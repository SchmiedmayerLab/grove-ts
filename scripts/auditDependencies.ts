//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { execFile } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

const executeFile = promisify(execFile);
const repositoryRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));

interface AuditTarget {
  arguments: string[];
  /** Reasons by GitHub advisory ID. */
  exceptions: Map<string, string>;
}

interface AuditAdvisory {
  github_advisory_id?: string;
  title?: string;
  url?: string;
}

/** Fields of the `pnpm audit --json` output that the validation reads. */
interface AuditReport {
  advisories?: Record<string, AuditAdvisory>;
  error?: { code?: string; message?: string; summary?: string };
  metadata?: unknown;
}

/** Temporary, documented exceptions for each audited dependency tree. */
export const auditTargets = {
  root: {
    arguments: [],
    // html-minifier-terser has no patched release. Docusaurus and html-webpack-plugin use it only to
    // minify the documentation site built from this repository. Remove these entries once a patched
    // release or a replacement is installable.
    exceptions: new Map([
      ["GHSA-rhj3-8v7v-9x9v", "html-minifier-terser, documentation build only"],
      ["GHSA-8hjf-fpv2-qp3w", "html-minifier-terser, documentation build only"],
      ["GHSA-64vc-xmc6-68xc", "html-minifier-terser, documentation build only"],
      ["GHSA-w94h-pxwq-2r67", "html-minifier-terser, documentation build only"],
      ["GHSA-8qm5-hj8f-2jcg", "html-minifier-terser, documentation build only"],
      ["GHSA-fqqw-8w82-9whr", "html-minifier-terser, documentation build only"],
      ["GHSA-xj2w-hgmw-33h3", "html-minifier-terser, documentation build only"],
      ["GHSA-xwg2-h89f-j6f4", "html-minifier-terser, documentation build only"],
    ]),
  },
  production: {
    arguments: ["--prod"],
    exceptions: new Map(),
  },
} satisfies Record<string, AuditTarget>;

const isAuditTargetName = (name: string): name is keyof typeof auditTargets =>
  Object.hasOwn(auditTargets, name);

/** Require every audit finding to resolve to an exact, temporary exception. */
export const validateAuditReport = (
  report: AuditReport,
  exceptions: Map<string, string> = auditTargets.root.exceptions,
) => {
  if (report.error) {
    throw new Error(
      `pnpm audit failed: ${report.error.summary ?? report.error.message ?? report.error.code ?? "unknown registry error"}`,
    );
  }

  const findings = new Set<string>();
  for (const advisory of Object.values(report.advisories ?? {})) {
    const id =
      advisory.github_advisory_id ??
      advisory.url?.match(/\/advisories\/(GHSA-[A-Za-z0-9-]+)$/)?.[1];
    if (!id) {
      throw new Error(
        `Unable to identify pnpm advisory: ${advisory.title ?? "unknown finding"}`,
      );
    }
    findings.add(id);
  }

  const unexpected = [...findings].filter((id) => !exceptions.has(id));
  if (unexpected.length > 0) {
    throw new Error(
      `Unexpected pnpm audit findings: ${unexpected.sort().join(", ")}`,
    );
  }

  const stale = [...exceptions.keys()].filter((id) => !findings.has(id));
  if (stale.length > 0) {
    throw new Error(
      `Remove resolved pnpm audit exceptions: ${stale.join(", ")}`,
    );
  }

  return [...findings].sort();
};

const run = async (targetName: string) => {
  if (!isAuditTargetName(targetName)) {
    throw new Error(
      `Unknown audit target "${targetName}"; expected one of: ${Object.keys(auditTargets).join(", ")}`,
    );
  }

  const target: AuditTarget = auditTargets[targetName];
  let output: string;
  try {
    const { stdout } = await executeFile(
      "pnpm",
      ["audit", ...target.arguments, "--audit-level=low", "--json"],
      { cwd: repositoryRoot, maxBuffer: 32 * 1024 * 1024 },
    );
    output = stdout;
  } catch (error) {
    // pnpm exits with an error when it finds advisories, but still prints the report.
    const { stdout } = error as { stdout?: string };
    if (!stdout) throw error;
    output = stdout;
  }

  const accepted = validateAuditReport(
    JSON.parse(output) as AuditReport,
    target.exceptions,
  );
  for (const id of accepted) {
    console.log(`Accepted temporary ${targetName} audit exception: ${id}`);
    console.log(target.exceptions.get(id));
  }
  if (accepted.length === 0) {
    console.log(`No ${targetName} audit findings.`);
  }
};

const isDirectExecution =
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isDirectExecution) await run(process.argv[2] ?? "root");
