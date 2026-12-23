//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run `pnpm run generate:modules` after changing the generator or a custom module.
//

import type * as R4 from "fhir/r4.js";
import { type ChoiceAlternative, choiceValue } from "../support/choice.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

/** An ImplementationGuide, as the functions of this module take it. */
export type ImplementationGuide = ReadonlyFhirJson<R4.ImplementationGuide>;

/** The value of `ImplementationGuide.definition.resource.example[x]`, one of its alternatives. */
export type DefinitionResourceExample =
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "canonical";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const definitionResourceExampleAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "exampleBoolean", true],
  ["canonical", "exampleCanonical", true],
];

/** Is an example/What is this an example of? */
export const definitionResourceExample = (
  implementationGuideDefinitionResource: ReadonlyFhirJson<R4.ImplementationGuideDefinitionResource>,
): DefinitionResourceExample | undefined =>
  choiceValue(
    implementationGuideDefinitionResource,
    definitionResourceExampleAlternatives,
  ) as DefinitionResourceExample | undefined;

/** The value of `ImplementationGuide.definition.page.name[x]`, one of its alternatives. */
export type DefinitionPageName =
  | {
      readonly type: "url";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const definitionPageNameAlternatives: readonly ChoiceAlternative[] = [
  ["url", "nameUrl", true],
  ["Reference", "nameReference", false],
];

/** Where to find that page */
export const definitionPageName = (
  implementationGuideDefinitionPage: ReadonlyFhirJson<R4.ImplementationGuideDefinitionPage>,
): DefinitionPageName | undefined =>
  choiceValue(
    implementationGuideDefinitionPage,
    definitionPageNameAlternatives,
  ) as DefinitionPageName | undefined;

/** The value of `ImplementationGuide.manifest.resource.example[x]`, one of its alternatives. */
export type ManifestResourceExample =
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "canonical";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const manifestResourceExampleAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "exampleBoolean", true],
  ["canonical", "exampleCanonical", true],
];

/** Is an example/What is this an example of? */
export const manifestResourceExample = (
  implementationGuideManifestResource: ReadonlyFhirJson<R4.ImplementationGuideManifestResource>,
): ManifestResourceExample | undefined =>
  choiceValue(
    implementationGuideManifestResource,
    manifestResourceExampleAlternatives,
  ) as ManifestResourceExample | undefined;
