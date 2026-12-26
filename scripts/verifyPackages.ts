//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import type { SourceMapPayload } from "node:module";
import { dirname, join, posix } from "node:path";
import type { PackageJson } from "type-fest";
import { findOptionalPeerErrors } from "./optionalPeers.ts";
import { readPublicWorkspacePackages, repositoryRoot } from "./workspaces.ts";

/** Fields of the `pnpm pack --json` output that the verification reads. */
interface PackMetadata {
  name: string;
  files: { path: string }[];
}

const publicPackages = await readPublicWorkspacePackages();
const workspaceNames = new Set(
  publicPackages.map(({ manifest }) => manifest.name),
);

const packOutput = execFileSync(
  "pnpm",
  [
    "--recursive",
    ...publicPackages.flatMap(({ workspace }) => [
      "--filter",
      `./${workspace}`,
    ]),
    "pack",
    "--json",
    "--dry-run",
  ],
  {
    cwd: repositoryRoot,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  },
);
const packMetadata = JSON.parse(packOutput) as PackMetadata | PackMetadata[];
// pnpm returns an array for several packages and a single object for one.
const packs = Array.isArray(packMetadata) ? packMetadata : [packMetadata];
const packsByName = new Map(packs.map((pack) => [pack.name, pack]));
const errors: string[] = [];

const check = (condition: boolean, message: string) => {
  if (!condition) errors.push(message);
};

const exportTargets = (value: PackageJson.Exports): string[] => {
  if (value === null) return [];
  if (typeof value === "string") return [value];
  return Object.values(value).flatMap(exportTargets);
};

const forbiddenPackageFile = (path: string) =>
  /(^|\/)(coverage|test|tests|\.storybook)(\/|$)/.test(path) ||
  /^dist\/src\/.*\.(?:[cm]?js|d\.ts)(?:\.map)?$/.test(path) ||
  /\.(spec|stories|test)\./.test(path) ||
  path.endsWith(".tsbuildinfo") ||
  path.includes("eslint_report");

// verbatimModuleSyntax keeps an import of only inline types as an import without bindings, which loads the module at runtime.
const emptyImport = /^\s*import\s*\{\s*\}\s*from\s/m;

for (const { manifest, workspace } of publicPackages) {
  const label = manifest.name;
  const pack = packsByName.get(label);
  check(pack !== undefined, `${label}: pnpm did not produce package metadata`);
  if (!pack) continue;

  const packageFiles = new Set(pack.files.map(({ path }) => path));
  const licenseCount = pack.files.filter(
    ({ path }) => path === "LICENSE",
  ).length;
  check(licenseCount === 1, `${label}: expected exactly one LICENSE file`);
  check(packageFiles.has("README.md"), `${label}: README.md is not published`);

  for (const { path } of pack.files) {
    check(
      !forbiddenPackageFile(path),
      `${label}: unexpected package file ${path}`,
    );
  }

  for (const { path } of pack.files) {
    if (!/\.[cm]?js$/.test(path)) continue;
    const source = readFileSync(join(repositoryRoot, workspace, path), "utf8");
    check(
      !emptyImport.test(source),
      `${label}: ${path} imports a module without bindings, use import type for type-only imports`,
    );
  }

  // A source map without embedded sources must point at sources that the package publishes.
  for (const { path } of pack.files) {
    if (!path.endsWith(".map")) continue;
    const sourceMap = JSON.parse(
      readFileSync(join(repositoryRoot, workspace, path), "utf8"),
    ) as Partial<SourceMapPayload>;
    if (sourceMap.sourcesContent?.every((content) => content !== null)) {
      continue;
    }
    for (const source of sourceMap.sources ?? []) {
      const sourcePath = posix.normalize(
        posix.join(dirname(path), sourceMap.sourceRoot ?? "", source ?? ""),
      );
      check(
        packageFiles.has(sourcePath),
        `${label}: ${path} points at ${sourcePath}, which is not published`,
      );
    }
  }

  for (const target of [
    manifest.main,
    manifest.types,
    ...exportTargets(manifest.exports ?? null),
  ]) {
    if (!target) continue;
    const normalizedTarget = target.replace(/^\.\//, "");
    check(
      packageFiles.has(normalizedTarget),
      `${label}: package target ${target} is missing`,
    );
  }

  errors.push(
    ...findOptionalPeerErrors({
      manifest,
      packageFiles,
      readPackageFile: (path) =>
        readFileSync(join(repositoryRoot, workspace, path), "utf8"),
    }).map((message) => `${label}: ${message}`),
  );

  const exportKeys = new Set(Object.keys(manifest.exports ?? {}));
  for (const path of packageFiles) {
    const [, directory, name] =
      /^dist\/(components|molecules|modules|utils)\/([^/]+)\.js$/.exec(path) ??
      [];
    if (!directory || !name) continue;

    const expectedExport = `./${directory}/${name}`;
    const packageUsesSubpath = [...exportKeys].some((key) =>
      key.startsWith(`./${directory}/`),
    );
    if (!packageUsesSubpath) continue;

    check(
      exportKeys.has(expectedExport),
      `${label}: built entry ${path} is not exported as ${expectedExport}`,
    );
  }

  for (const dependencyField of [
    "dependencies",
    "optionalDependencies",
    "peerDependencies",
  ] as const) {
    for (const [dependencyName, dependencyVersion] of Object.entries(
      manifest[dependencyField] ?? {},
    )) {
      if (!workspaceNames.has(dependencyName)) continue;

      check(
        dependencyVersion === "workspace:*",
        `${label}: ${dependencyName} must use the workspace:* protocol`,
      );
    }
  }
}

check(
  packs.length === publicPackages.length,
  `expected ${publicPackages.length} packages but pnpm described ${packs.length}`,
);
check(
  new Set(publicPackages.map(({ manifest }) => manifest.version)).size === 1,
  "all published workspace packages must use the same version",
);

if (errors.length > 0) {
  throw new Error(`Package verification failed:\n- ${errors.join("\n- ")}`);
}

const fileCount = packs.reduce((total, pack) => total + pack.files.length, 0);
console.log(`Verified ${packs.length} packages containing ${fileCount} files.`);
