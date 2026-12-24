//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { oxlintNodeConfig } from "@schmiedmayerlab/grove-configurations/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [oxlintNodeConfig],
  overrides: [
    {
      files: [
        "src/exchange/record.ts",
        "src/modules/*.custom.ts",
        "src/providers/*.ts",
        "src/questionnaire-authoring/data.generated.ts",
        "test/exchange.test.ts",
        "test/helpers.test.ts",
        "test/questionnaire-authoring.test.ts",
      ],
      rules: {
        // These are canonical FHIR code system identifiers, which are `http` URIs by definition.
        "sonarjs/no-clear-text-protocols": "off",
      },
    },
    {
      files: ["src/exchange/identity.ts", "src/providers/recording.ts"],
      rules: {
        // UUID version 5 and Attachment.hash are defined over SHA-1. Neither protects anything.
        "sonarjs/hashing": "off",
      },
    },
    {
      files: [
        "scripts/generate-modules.mjs",
        "scripts/generate-zod-schemas.mjs",
        "scripts/zod-generator-input.mjs",
      ],
      rules: {
        // Each renderer follows one StructureDefinition element kind by kind; splitting it would
        // separate the branches that the release defines together.
        "sonarjs/cognitive-complexity": "off",
      },
    },
    {
      files: ["src/zod/*/schemas.generated.ts"],
      rules: {
        // The generated graph mirrors the specification, whose types refer to each other.
        "import/no-cycle": "off",
      },
    },
  ],
});
