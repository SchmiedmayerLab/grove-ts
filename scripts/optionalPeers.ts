//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { posix } from "node:path";
import type { PackageJson } from "type-fest";

interface OptionalPeerOptions {
  manifest: Pick<PackageJson, "exports" | "peerDependenciesMeta">;
  /** Published files, relative to the package root. */
  packageFiles: Set<string>;
  readPackageFile: (path: string) => string;
}

const moduleSpecifiers = (source: string) =>
  [...source.matchAll(/\b(?:from|import)\s*\(?\s*["']([^"'\n]+)["']/g)].flatMap(
    ([, specifier]) => specifier ?? [],
  );

/** Collect the JavaScript and declaration files of an export with `types` and `default` conditions. */
const entryFiles = (target: PackageJson.Exports) => {
  if (!target || typeof target === "string" || Array.isArray(target)) return [];
  const conditions: Record<string, PackageJson.Exports> = target;
  return [conditions.types, conditions.default]
    .filter((file) => typeof file === "string")
    .filter((file) => /\.(?:js|d\.ts)$/.test(file))
    .map((file) => posix.normalize(file));
};

const resolveRelative = (
  importer: string,
  specifier: string,
  packageFiles: Set<string>,
) => {
  const target = posix.join(posix.dirname(importer), specifier);
  const candidates = /\.d\.ts$/.test(importer)
    ? [
        target.replace(/\.js$/, ".d.ts"),
        `${target}.d.ts`,
        posix.join(target, "index.d.ts"),
      ]
    : [target];
  return candidates.find((candidate) => packageFiles.has(candidate));
};

/**
 * Find entry points that load an optional peer dependency although they are not dedicated to it.
 * Only the `./<peer>` entry point may load an optional peer, because every other one has to work without it.
 * Both the JavaScript and the type declarations are followed through their relative imports.
 */
export const findOptionalPeerErrors = ({
  manifest,
  packageFiles,
  readPackageFile,
}: OptionalPeerOptions) => {
  const optionalPeers = Object.entries(manifest.peerDependenciesMeta ?? {})
    .filter(([, meta]) => meta?.optional)
    .map(([name]) => name);
  if (optionalPeers.length === 0) return [];

  const errors: string[] = [];
  for (const [entry, conditions] of Object.entries(manifest.exports ?? {})) {
    const forbiddenPeers = optionalPeers.filter(
      (peer) => entry !== `./${peer}`,
    );
    const queue = entryFiles(conditions);
    const visited = new Set(queue);

    // The loop also visits the files that are added while it runs.
    for (const file of queue) {
      for (const specifier of moduleSpecifiers(readPackageFile(file))) {
        if (specifier.startsWith(".")) {
          const target = resolveRelative(file, specifier, packageFiles);
          if (!target) {
            errors.push(`${file} imports ${specifier}, which is not published`);
          } else if (!visited.has(target)) {
            visited.add(target);
            queue.push(target);
          }
          continue;
        }

        const peer = forbiddenPeers.find(
          (name) => specifier === name || specifier.startsWith(`${name}/`),
        );
        if (peer) {
          errors.push(
            `entry ${entry} loads the optional peer dependency ${peer} through ${file}`,
          );
        }
      }
    }
  }
  return [...new Set(errors)];
};
