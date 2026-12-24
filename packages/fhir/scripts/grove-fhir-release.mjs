//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

// Reads the assets of the Grove FHIR release that `grove-fhir.json` pins by version, source
// commit and SHA-256, and the files it pins at a commit no release contains. Every file is
// checked against its digest each time it is read.

import { Buffer } from "node:buffer";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pid } from "node:process";
import { fileURLToPath } from "node:url";

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const REPOSITORY = "https://github.com/SchmiedmayerLab/grove-fhir";

export const pin = JSON.parse(
  await readFile(join(PACKAGE_ROOT, "grove-fhir.json"), "utf8"),
);
const CACHE = join(PACKAGE_ROOT, ".fhir-cache");

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

/** Downloads a file once into the cache and returns its path; `expected` is its SHA-256. */
const download = async (url, path, expected) => {
  if (typeof expected !== "string" || !/^[\da-f]{64}$/u.test(expected)) {
    throw new Error(`grove-fhir.json pins no SHA-256 digest for ${url}.`);
  }
  const cached = await readFile(path).catch(() => undefined);
  if (cached !== undefined && sha256(cached) === expected) return path;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Could not fetch ${url}: ${response.status}`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  const actual = sha256(bytes);
  if (actual !== expected) {
    throw new Error(
      `${url} does not match its pinned digest.\n  expected ${expected}\n  actual   ${actual}`,
    );
  }
  await mkdir(dirname(path), { recursive: true });
  await writeFile(`${path}.${pid}`, bytes);
  await rename(`${path}.${pid}`, path);
  return path;
};

const asset = (name) =>
  download(
    `${REPOSITORY}/releases/download/${pin.version}/${name}`,
    join(CACHE, `grove-fhir#${pin.version}`, name),
    pin.assets[name],
  );

/** A JSON file at the pinned commit that no release contains. */
export const unreleased = async (path) => {
  const { commit, files } = pin.unreleased;
  const file = await download(
    `${REPOSITORY}/raw/${commit}/${path}`,
    join(CACHE, `grove-fhir@${commit}`, path),
    files[path],
  );
  return JSON.parse(await readFile(file, "utf8"));
};

const archiveMember = async (name, member) => {
  // A fixed path, so a writable directory early in PATH cannot stand in for tar.
  const result = spawnSync(
    "/usr/bin/tar",
    ["-xzOf", await asset(name), member],
    { maxBuffer: 64 * 1024 * 1024 },
  );
  if (result.status !== 0 || result.stdout.length === 0) {
    const reason =
      result.error?.message || result.stderr.toString().trim() || "it is empty";
    throw new Error(`Could not read ${member} from ${name}: ${reason}`);
  }
  return result.stdout;
};

/** Fails unless the release records the pinned commit as its source and the pinned packages. */
export const verifyRelease = async () => {
  const manifest = JSON.parse(
    await readFile(
      await asset(`publication-manifest-${pin.version}.json`),
      "utf8",
    ),
  );
  if (
    manifest.releaseVersion !== pin.version ||
    manifest.sourceRevision !== pin.commit
  ) {
    throw new Error(
      `The Grove FHIR release records ${manifest.releaseVersion} built from ${manifest.sourceRevision}, ` +
        `not ${pin.version} built from ${pin.commit}.`,
    );
  }
  for (const [name, digest] of Object.entries(pin.assets)) {
    const id = name.replace(`-${pin.version}.tgz`, "");
    if (id !== name && manifest.packages[id]?.sha256 !== digest) {
      throw new Error(
        `The Grove FHIR release records another digest for ${id}.`,
      );
    }
  }
};

/** A machine-readable contract of the release, with the digest of its bytes. */
export const contract = async (path) => {
  const bytes = await archiveMember(
    `grove-fhir-machine-contracts-${pin.version}.tar.gz`,
    path,
  );
  return { value: JSON.parse(bytes.toString("utf8")), sha256: sha256(bytes) };
};

/** A reader for the resources of one guide package of the release. */
export const guidePackage = async (guide) => {
  const id = `org.grovealliance.fhir.${guide}`;
  const name = `${id}-${pin.version}.tgz`;
  const read = async (path) =>
    JSON.parse(
      (await archiveMember(name, `package/${path}.json`)).toString("utf8"),
    );
  const metadata = await read("package");
  if (metadata.name !== id || metadata.version !== pin.version) {
    throw new Error(`${name} is not the package ${id}#${pin.version}.`);
  }
  return {
    read,
    fhirVersions: metadata.fhirVersions,
    reference: { id, version: pin.version, sha256: pin.assets[name] },
  };
};
