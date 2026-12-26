//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { posix } from "node:path";

const moduleSpecifiers = (source) =>
  [...source.matchAll(/\b(?:from|import)\s*\(?\s*["']([^"'\n]+)["']/g)].map(
    ([, specifier]) => specifier,
  );

const resolveRelative = (importer, specifier, packageFiles) => {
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
}) => {
  const optionalPeers = Object.entries(manifest.peerDependenciesMeta ?? {})
    .filter(([, { optional }]) => optional)
    .map(([name]) => name);
  if (optionalPeers.length === 0) return [];

  const errors = [];
  for (const [entry, conditions] of Object.entries(manifest.exports ?? {})) {
    const forbiddenPeers = optionalPeers.filter(
      (peer) => entry !== `./${peer}`,
    );
    const queue = [conditions.types, conditions.default]
      .filter((target) => /\.(?:js|d\.ts)$/.test(target ?? ""))
      .map((target) => posix.normalize(target));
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
