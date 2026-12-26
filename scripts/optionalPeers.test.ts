//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { PackageJson } from "type-fest";
import { findOptionalPeerErrors } from "./optionalPeers.ts";

const entry = (name: string) => ({
  types: `./dist/${name}.d.ts`,
  default: `./dist/${name}.js`,
});

const check = (files: Record<string, string>, manifest: PackageJson = {}) =>
  findOptionalPeerErrors({
    manifest: {
      peerDependenciesMeta: { firebase: { optional: true } },
      exports: { ".": entry("index"), "./firebase": entry("firebase") },
      ...manifest,
    },
    packageFiles: new Set(Object.keys(files)),
    readPackageFile: (path) => files[path] ?? "",
  });

const validFiles = {
  "dist/index.js": 'import{a}from"./chunk.js";import{b}from"react";',
  "dist/index.d.ts": "export * from './Button';",
  "dist/chunk.js": 'import("./lazy.js");',
  "dist/lazy.js": 'import "firebase-tools";',
  "dist/Button/index.d.ts": 'export type A = import("react").ReactNode;',
  "dist/firebase.js": 'import{c}from"firebase/auth";',
  "dist/firebase.d.ts": "export * from './firebase/index.js';",
  "dist/firebase/index.d.ts": "import { Auth } from 'firebase/auth';",
};

describe("findOptionalPeerErrors", () => {
  it("allows the peer in its own entry point", () => {
    assert.deepEqual(check(validFiles), []);
  });

  it("reports a peer that another entry point loads through a chunk", () => {
    assert.deepEqual(
      check({ ...validFiles, "dist/lazy.js": 'import{a}from"firebase/app";' }),
      [
        "entry . loads the optional peer dependency firebase through dist/lazy.js",
      ],
    );
  });

  it("reports a peer that only the type declarations use", () => {
    assert.deepEqual(
      check({
        ...validFiles,
        "dist/Button/index.d.ts": 'export type A = import("firebase").A;',
      }),
      [
        "entry . loads the optional peer dependency firebase through dist/Button/index.d.ts",
      ],
    );
  });

  it("reports relative imports that cannot be followed", () => {
    assert.deepEqual(
      check({ ...validFiles, "dist/lazy.js": 'import "./missing.js";' }),
      ["dist/lazy.js imports ./missing.js, which is not published"],
    );
  });

  it("ignores required peers", () => {
    assert.deepEqual(
      check(
        { ...validFiles, "dist/lazy.js": 'import "firebase/app";' },
        { peerDependenciesMeta: {} },
      ),
      [],
    );
  });
});
