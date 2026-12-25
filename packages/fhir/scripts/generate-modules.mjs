//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Generates the public helper modules: one per FHIR type with choice elements or a hand-written
 * `<name>.custom.ts`, the root namespace re-exports, and the package.json subpath exports.
 *
 *   node scripts/generate-modules.mjs           rewrite the modules
 *   node scripts/generate-modules.mjs --check   fail if any differs from a fresh generation
 */

import { existsSync } from "node:fs";
import { readdir, readFile, unlink, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import process, { argv, stdout } from "node:process";
import { fileURLToPath } from "node:url";
import { formatSource } from "./format-source.mjs";
import {
  RELEASES,
  fhirPackage,
  loadDefinitions,
} from "./generate-zod-schemas.mjs";

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MODULES = resolve(PACKAGE_ROOT, "src/modules");
const INDEX = resolve(PACKAGE_ROOT, "src/modules.generated.ts");
const MANIFEST = resolve(PACKAGE_ROOT, "package.json");
const VALUE_SETS = resolve(PACKAGE_ROOT, "src/zod/r4/value-sets.generated.ts");
const CUSTOM = ".custom.ts";
const GENERATED_MARKER = "// GENERATED FILE.";

/** Subpaths that name package features rather than FHIR types; no module may take them. */
const RESERVED_SUBPATHS = new Set([
  "package.json",
  "questionnaire-authoring",
  "questionnaire-translation",
  "r4",
]);

const RESERVED_WORDS = new Set([
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "debugger",
  "default",
  "delete",
  "do",
  "else",
  "enum",
  "export",
  "extends",
  "false",
  "finally",
  "for",
  "function",
  "if",
  "import",
  "in",
  "instanceof",
  "new",
  "null",
  "return",
  "super",
  "switch",
  "this",
  "throw",
  "true",
  "try",
  "typeof",
  "var",
  "void",
  "while",
  "with",
  "yield",
  "let",
  "static",
  "implements",
  "interface",
  "package",
  "private",
  "protected",
  "public",
  "await",
]);

const HEADER = `//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
${GENERATED_MARKER} Run \`pnpm run generate:modules\` after changing the generator or a custom module.
//

`;

/** The JSON type of each FHIR primitive that is not carried as a string. */
const PRIMITIVE_JSON_TYPES = new Map([
  ["boolean", "boolean"],
  ["decimal", "number"],
  ["integer", "number"],
  ["positiveInt", "number"],
  ["unsignedInt", "number"],
]);

const upperFirst = (value) => value.charAt(0).toUpperCase() + value.slice(1);
const lowerFirst = (value) => value.charAt(0).toLowerCase() + value.slice(1);

/** `QuestionnaireResponse` gives `questionnaire-response`, `date-time` gives `DateTime`. */
const kebab = (name) =>
  name.replaceAll(/(?<=[a-z0-9])(?=[A-Z])/gu, "-").toLowerCase();
const pascalFromKebab = (name) =>
  name
    .split("-")
    .map((part) => upperFirst(part))
    .join("");

/** The FHIR type of a choice alternative as the TSDoc and the discriminant name it. */
const isPrimitive = (code, structures) =>
  structures.get(code)?.kind === "primitive-type";

const docComment = (text) =>
  text
    ? `/** ${String(text).replaceAll(/\s+/gu, " ").replaceAll("*/", "* /").trim()} */\n`
    : "";

/** The choice elements a structure declares itself, in snapshot order. */
const ownChoices = (structure) =>
  (structure.snapshot?.element ?? []).filter(
    (element) =>
      element.path.endsWith("[x]") &&
      element.path.split(".")[0] === structure.type &&
      (element.base?.path ?? element.path).split(".")[0] === structure.type,
  );

const declaredInterfaces = async () => {
  const declarations = await readFile(
    resolve(PACKAGE_ROOT, "node_modules/@types/fhir/r4.d.ts"),
    "utf8",
  );
  return new Set(
    [...declarations.matchAll(/^export interface (\w+)/gmu)].map(
      (match) => match[1],
    ),
  );
};

/** The names a hand-written module exports, so a generated one cannot shadow them. */
const customExports = (source) => {
  const names = new Set(
    [
      ...source.matchAll(
        /^export (?:declare )?(?:async )?(?:function\*?|const|let|type|interface|class) (\w+)/gmu,
      ),
    ].map((match) => match[1]),
  );
  // Re-exports name their binding last: `export { a, b as c } from "./x.js"` exports a and c.
  for (const [, list] of source.matchAll(/^export (?:type )?\{([^}]*)\}/gmu)) {
    for (const part of list.split(",")) {
      const name = part
        .trim()
        .split(" as ")
        .pop()
        ?.replace(/^type /u, "")
        .trim();
      if (name) names.add(name);
    }
  }
  if (/^export \*(?! as)/mu.test(source)) {
    throw new Error(
      "A custom module may not use `export *`, which hides what it declares.",
    );
  }
  return names;
};

const renderAccessor = (structure, element, context) => {
  const segments = element.path.replace("[x]", "").split(".").slice(1);
  const accessor = lowerFirst(
    segments.map((segment) => upperFirst(segment)).join(""),
  );
  const typeName = upperFirst(accessor);
  if (RESERVED_WORDS.has(accessor)) {
    throw new Error(`${element.path} would name a function ${accessor}.`);
  }
  const ownerPath = element.path.split(".").slice(0, -1);
  const ownerType =
    ownerPath.length === 1
      ? structure.type
      : ownerPath.map((part) => upperFirst(part)).join("");
  if (!context.interfaces.has(ownerType)) {
    throw new Error(
      `${element.path}: @types/fhir declares no ${ownerType} to type the accessor's input.`,
    );
  }
  const base = element.path.split(".").pop().replace("[x]", "");
  const variants = [];
  const alternatives = [];
  for (const { code } of element.type ?? []) {
    const key = `${base}${upperFirst(code)}`;
    if (isPrimitive(code, context.structures)) {
      const json = PRIMITIVE_JSON_TYPES.get(code) ?? "string";
      variants.push(
        `{ readonly type: ${JSON.stringify(code)}; readonly value: ${json} | undefined; readonly element: ReadonlyFhirJson<R4.Element> | undefined }`,
      );
      alternatives.push(
        `[${JSON.stringify(code)}, ${JSON.stringify(key)}, true]`,
      );
    } else {
      if (!context.interfaces.has(code)) {
        throw new Error(`${element.path}: @types/fhir declares no ${code}.`);
      }
      variants.push(
        `{ readonly type: ${JSON.stringify(code)}; readonly value: ReadonlyFhirJson<R4.${code}> }`,
      );
      alternatives.push(
        `[${JSON.stringify(code)}, ${JSON.stringify(key)}, false]`,
      );
    }
  }
  const parameter = lowerFirst(ownerType);
  return {
    names: [accessor, typeName],
    source:
      `/** The value of \`${element.path}\`, one of its alternatives. */\n` +
      `export type ${typeName} =\n  | ${variants.join("\n  | ")}\n\n` +
      `const ${accessor}Alternatives: readonly ChoiceAlternative[] = [\n  ${alternatives.join(",\n  ")},\n]\n\n` +
      docComment(element.short) +
      `export const ${accessor} = (${parameter}: ReadonlyFhirJson<R4.${ownerType}>): ${typeName} | undefined =>\n` +
      `  choiceValue(${parameter}, ${accessor}Alternatives) as ${typeName} | undefined\n`,
    alternatives: (element.type ?? []).map(({ code }) => ({
      type: code,
      key: `${base}${upperFirst(code)}`,
      primitive: isPrimitive(code, context.structures),
    })),
    accessor,
    path: element.path,
  };
};

const renderModule = (name, structure, accessors, custom) => {
  const lines = [HEADER];
  if (structure !== undefined) {
    lines.push(`import type * as R4 from 'fhir/r4.js'`);
    lines.push(`import type { ReadonlyFhirJson } from '../zod/json.js'`);
  }
  if (accessors.length > 0) {
    lines.push(
      `import { type ChoiceAlternative, choiceValue } from '../support/choice.js'`,
    );
  }
  lines.push("");
  if (structure !== undefined) {
    lines.push(
      `/** ${/^[AEIOU]/u.test(structure.type) ? "An" : "A"} ${structure.type}, as the functions of this module take it. */\n` +
        `export type ${structure.type} = ReadonlyFhirJson<R4.${structure.type}>\n`,
    );
  }
  for (const accessor of accessors) lines.push(accessor.source);
  if (custom) lines.push(`export * from './${name}.custom.js'\n`);
  return lines.join("\n");
};

const main = async (args) => {
  const check = args.includes("--check");
  const { structures } = await loadDefinitions(await fhirPackage(RELEASES.r4));
  const context = { structures, interfaces: await declaredInterfaces() };

  const customFiles = (await readdir(MODULES)).filter((file) =>
    file.endsWith(CUSTOM),
  );
  const customNames = new Set(
    customFiles.map((file) => file.slice(0, -CUSTOM.length)),
  );
  const typeByModule = new Map();
  for (const structure of structures.values()) {
    if (
      structure.derivation !== "specialization" ||
      structure.abstract === true
    )
      continue;
    if (structure.kind !== "resource" && structure.kind !== "complex-type")
      continue;
    if (!context.interfaces.has(structure.type)) continue;
    typeByModule.set(kebab(structure.type), structure);
  }

  const valueSetTypes = new Set(
    [
      ...(await readFile(VALUE_SETS, "utf8")).matchAll(/^export type (\w+)/gmu),
    ].map((match) => match[1]),
  );

  const modules = new Map();
  const accessorTable = [];
  for (const [name, structure] of typeByModule) {
    const choices = ownChoices(structure);
    if (choices.length === 0 && !customNames.has(name)) continue;
    modules.set(name, { structure, choices });
  }
  for (const name of customNames) {
    if (!modules.has(name))
      modules.set(name, { structure: typeByModule.get(name), choices: [] });
  }

  const outputs = new Map();
  for (const [name, { structure, choices }] of [...modules].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    if (RESERVED_SUBPATHS.has(name)) {
      throw new Error(`The module ${name} would take a reserved subpath.`);
    }
    const namespace = structure?.type ?? pascalFromKebab(name);
    if (valueSetTypes.has(namespace)) {
      throw new Error(
        `The namespace ${namespace} collides with a value-set type.`,
      );
    }
    const accessors = choices.map((element) =>
      renderAccessor(structure, element, context),
    );
    const custom = customNames.has(name);
    if (custom) {
      const declared = customExports(
        await readFile(join(MODULES, `${name}${CUSTOM}`), "utf8"),
      );
      const generated = [
        structure?.type,
        ...accessors.flatMap((accessor) => accessor.names),
      ];
      for (const generatedName of generated) {
        if (generatedName !== undefined && declared.has(generatedName)) {
          throw new Error(
            `${name}${CUSTOM} declares ${generatedName}, which the generated module declares.`,
          );
        }
      }
    }
    for (const accessor of accessors) {
      accessorTable.push({
        module: name,
        accessor: accessor.accessor,
        path: accessor.path,
        alternatives: accessor.alternatives,
      });
    }
    outputs.set(
      join(MODULES, `${name}.ts`),
      renderModule(name, structure, accessors, custom),
    );
    modules.get(name).namespace = namespace;
  }

  const ordered = [...modules].sort(([a], [b]) => a.localeCompare(b));
  outputs.set(
    INDEX,
    `${HEADER}${ordered
      .map(
        ([name, { namespace }]) =>
          `export * as ${namespace} from './modules/${name}.js'`,
      )
      .join("\n")}\n`,
  );
  // The accessor table drives the test that exercises every generated accessor.
  outputs.set(
    resolve(PACKAGE_ROOT, "test/choice-accessors.generated.ts"),
    `${HEADER}/** A generated choice accessor with its module and alternatives. */\n` +
      `export interface ChoiceAccessor {\n  readonly module: string\n  readonly accessor: string\n  readonly path: string\n` +
      `  readonly alternatives: ReadonlyArray<{ readonly type: string; readonly key: string; readonly primitive: boolean }>\n}\n\n` +
      `/** Every generated choice accessor. */\n` +
      `export const CHOICE_ACCESSORS: readonly ChoiceAccessor[] = ${JSON.stringify(accessorTable)}\n`,
  );

  const manifest = JSON.parse(await readFile(MANIFEST, "utf8"));
  // Entries that are not modules, such as `.` and feature subpaths, are kept as they are.
  const moduleTargets = (entry) =>
    typeof entry?.default === "string" &&
    entry.default.startsWith("./dist/modules/");
  const kept = Object.entries(manifest.exports ?? {}).filter(
    ([, entry]) => !moduleTargets(entry),
  );
  for (const [subpath] of kept) {
    if (modules.has(subpath.slice(2))) {
      throw new Error(
        `The exports entry ${subpath} would hide the module of the same name.`,
      );
    }
  }
  manifest.exports = {
    ...Object.fromEntries(kept),
    ...Object.fromEntries(
      ordered.map(([name]) => [
        `./${name}`,
        {
          types: `./dist/modules/${name}.d.ts`,
          default: `./dist/modules/${name}.js`,
        },
      ]),
    ),
  };
  outputs.set(MANIFEST, `${JSON.stringify(manifest, undefined, 2)}\n`);

  const formatted = new Map();
  for (const [path, source] of outputs) {
    formatted.set(path, await formatSource(path, source));
  }
  // A generated module whose type lost its last choice and custom file must go, too.
  const stale = (await readdir(MODULES))
    .filter((file) => file.endsWith(".ts") && !file.endsWith(CUSTOM))
    .map((file) => join(MODULES, file))
    .filter((path) => !formatted.has(path));
  const staleGenerated = [];
  for (const path of stale) {
    if ((await readFile(path, "utf8")).includes(GENERATED_MARKER))
      staleGenerated.push(path);
  }

  if (check) {
    const differing = [];
    for (const [path, source] of formatted) {
      const current = existsSync(path) ? await readFile(path, "utf8") : "";
      if (current !== source) differing.push(path);
    }
    differing.push(...staleGenerated);
    if (differing.length > 0) {
      stdout.write(
        `Stale generated modules; run pnpm run generate:modules:\n${differing.join("\n")}\n`,
      );
      process.exitCode = 1;
      return;
    }
    stdout.write(
      `${modules.size} modules and ${accessorTable.length} choice accessors current\n`,
    );
    return;
  }
  for (const [path, source] of formatted) await writeFile(path, source, "utf8");
  for (const path of staleGenerated) await unlink(path);
  stdout.write(
    `Wrote ${modules.size} modules with ${accessorTable.length} choice accessors\n`,
  );
};

await main(argv.slice(2));
