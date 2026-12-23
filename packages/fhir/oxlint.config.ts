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
