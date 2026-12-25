# This source file is part of the Grove open-source project
#
# SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
#
# SPDX-License-Identifier: MIT

"""Focused subject-type projection tests."""

from pathlib import Path
import runpy
import unittest
from unittest.mock import patch

generator = Path(__file__).with_name("prepare-questionnaire-authoring.py")
project = runpy.run_path(str(generator))["questionnaire_subject_type"]


class QuestionnaireSubjectTypeTests(unittest.TestCase):
    def setUp(self):
        path = "Questionnaire.subjectType"
        self.differential = {"id": path, "path": path, "min": 1, "max": "1", "fixedCode": "Group"}
        self.snapshot = {**self.differential, "type": [{"code": "code"}]}
        self.profile = {
            "snapshot": {"element": [self.snapshot]},
            "differential": {"element": [self.differential]},
        }

    def test_projects_snapshot_code_with_optional_differential_type(self):
        self.assertEqual(project(self.profile), "Group")
        self.differential["type"] = [{"code": "code"}]
        self.assertEqual(project(self.profile), "Group")

    def test_rejects_pattern_in_either_section(self):
        for section, element in (("snapshot", self.snapshot), ("differential", self.differential)):
            with self.subTest(section=section), patch.dict(element, patternCode="Patient"):
                with self.assertRaisesRegex(ValueError, "Questionnaire.subjectType must not also declare a pattern"):
                    project(self.profile)

    def test_rejects_explicit_contradictory_type_in_either_section(self):
        for section, element in (("snapshot", self.snapshot), ("differential", self.differential)):
            for types in ([{"code": "string"}], [], None):
                with self.subTest(section=section, types=types), patch.dict(element, type=types):
                    with self.assertRaisesRegex(ValueError, "Questionnaire.subjectType must have exactly one code datatype"):
                        project(self.profile)

    def test_rejects_missing_or_ambiguous_snapshot_type(self):
        del self.snapshot["type"]
        with self.assertRaisesRegex(ValueError, "snapshot: Questionnaire.subjectType"):
            project(self.profile)
        self.snapshot["type"] = [{"code": "code"}, {"code": "string"}]
        with self.assertRaisesRegex(ValueError, "snapshot: Questionnaire.subjectType"):
            project(self.profile)


if __name__ == "__main__":
    unittest.main()
