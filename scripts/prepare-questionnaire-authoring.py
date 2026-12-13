# This source file is part of the Grove open-source project
#
# SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
#
# SPDX-License-Identifier: MIT

"""Project pinned Grove FHIR artifacts into the questionnaire authoring dataset."""

import argparse
import hashlib
import io
import json
from pathlib import Path
import re
import subprocess
import tarfile

CATALOG = "catalog/measurement-catalog.json"
SOURCE_PATHS = ("Scripts", "catalog", "LICENSES", "CONTRIBUTORS.md")
RELEASE_REPOSITORY = "schmiedmayerlab/grove-fhir"
DESTINATION = (
    Path(__file__).resolve().parents[1]
    / "packages/fhir/src/questionnaire-authoring-data.json"
)


def git(repo, *args):
    return subprocess.check_output(["git", "-C", repo, *args])


def read_member(archive, name):
    member = archive.getmember(f"package/{name}.json")
    if not member.isfile():
        raise ValueError(f"Expected a regular archive member: {member.name}")
    with archive.extractfile(member) as file:
        return json.load(file)


def verified_source(repo, validator, manifest, release_packages):
    revision = manifest["contractRevision"]
    if not re.fullmatch(r"[0-9a-f]{40}", revision):
        raise ValueError("The validator manifest must identify an exact guide commit")
    snapshot = "guideSnapshot" in manifest
    if snapshot == ("guideRelease" in manifest):
        raise ValueError("Declare exactly one of guideSnapshot and guideRelease")
    if snapshot:
        if release_packages is not None:
            raise ValueError("--release-packages requires a guideRelease manifest")
        version = manifest["guideSnapshot"]["packageVersion"]
        archive_directory = validator / "snapshot" / revision
        git(repo, "verify-commit", revision)
    else:
        release = manifest["guideRelease"]
        version = release["tag"]
        if release["repository"].lower() != RELEASE_REPOSITORY or release["sourceRevision"] != revision:
            raise ValueError("The release must identify the Grove FHIR repository and exact source commit")
        if not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?", version):
            raise ValueError("The release tag must be a package version")
        if release_packages is None:
            raise ValueError("Use --release-packages with the packages fetched by the validator")
        tag = f"refs/tags/{version}"
        git(repo, "verify-tag", tag)
        if git(repo, "rev-parse", f"{tag}^{{commit}}").decode().strip() != revision:
            raise ValueError("The signed guide tag does not point to the manifest's source commit")
        archive_directory = release_packages

    archive = git(repo, "archive", revision, *SOURCE_PATHS)
    if hashlib.sha256(archive).hexdigest() != manifest["sourceArchiveSHA256"]:
        raise ValueError("Validator manifest source archive SHA-256 mismatch")
    return revision, version, archive_directory


def package_archive(archive_directory, manifest, guide, version):
    package_id = f"org.grovealliance.fhir.{guide}"
    [record] = [
        package for package in manifest["guides"] if package["source"] == guide
    ]
    filename = record["file"]
    digest = record["sha256"]
    if (
        record["packageId"] != package_id
        or not re.fullmatch(r"[A-Za-z0-9._-]+\.tgz", filename)
        or not re.fullmatch(r"[0-9a-f]{64}", digest)
    ):
        raise ValueError(f"The validator manifest does not pin a valid {guide} archive")
    content = (archive_directory / filename).read_bytes()
    if hashlib.sha256(content).hexdigest() != digest:
        raise ValueError(f"SHA-256 mismatch for {filename}")
    return content, {"id": package_id, "version": version, "sha256": digest}


def verify_package(archive, package, fhir_version):
    metadata = read_member(archive, "package")
    if (
        metadata["name"] != package["id"]
        or metadata["version"] != package["version"]
        or fhir_version not in metadata["fhirVersions"]
    ):
        raise ValueError(f"Unexpected FHIR package metadata for {package['id']}")


def structure_definition(archive, id_, resource_type):
    profile = read_member(archive, f"StructureDefinition-{id_}")
    if (
        profile["id"] != id_
        or profile["resourceType"] != "StructureDefinition"
        or profile["type"] != resource_type
        or not profile["url"].startswith(("https://", "http://"))
    ):
        raise ValueError(f"Unexpected StructureDefinition for {id_}")
    return profile


def questionnaire_subject_type(profile):
    path = "Questionnaire.subjectType"
    codes = []
    for section in ("snapshot", "differential"):
        definition = profile.get(section)
        elements = definition.get("element") if isinstance(definition, dict) else None
        error = f"{section}: expected one {path} element with cardinality 1..1 and a fixedCode"
        if not isinstance(elements, list) or any(not isinstance(element, dict) for element in elements):
            raise ValueError(error)
        matches = [
            element for element in elements if element.get("id") == path or element.get("path") == path
        ]
        if len(matches) != 1:
            raise ValueError(error)
        [element] = matches
        code = element.get("fixedCode")
        if (
            element.get("id") != path
            or element.get("path") != path
            or type(element.get("min")) is not int
            or element["min"] != 1
            or element.get("max") != "1"
            or not isinstance(code, str)
            or not re.fullmatch(r"\S+", code)
            or any(key.startswith("fixed") and key != "fixedCode" for key in element)
        ):
            raise ValueError(error)
        if any(key.startswith("pattern") for key in element):
            raise ValueError(f"{section}: {path} must not also declare a pattern")
        if section == "snapshot" or "type" in element:
            types = element.get("type")
            if (
                not isinstance(types, list)
                or len(types) != 1
                or not isinstance(types[0], dict)
                or types[0].get("code") != "code"
            ):
                raise ValueError(f"{section}: {path} must have exactly one code datatype")
        codes.append(code)
    if codes[0] != codes[1]:
        raise ValueError(f"Snapshot and differential disagree on {path}.fixedCode")
    return codes[0]


def coding(source):
    return {key: source[key] for key in ("system", "code", "display") if key in source}


def result_facts(source, system):
    return {
        "valueSet": source["valueSet"],
        "resultCodes": [coding({**result, "system": system}) for result in source["resultCodes"]],
    }


def quantity_facts(quantity, unit_displays):
    facts = {key: quantity[key] for key in ("system", "code", "unit")}
    display = unit_displays.get((facts["system"], facts["code"]))
    if display is not None:
        facts["authoringDisplay"] = display
    return facts


def component_facts(component, profile, archive, unit_displays):
    component_id = component["id"]
    element = next(
        element for element in profile["snapshot"]["element"]
        if element["id"] == f"Observation.component:{component_id}"
    )
    cardinality = f"{element['min']}..{element['max']}"
    if component.get("cardinality", cardinality) != cardinality:
        raise ValueError(f"Catalog and profile disagree on {profile['id']}.{component_id}")
    facts = {"id": component_id, "code": coding(component), "cardinality": cardinality}
    if component.get("quantity"):
        facts["quantity"] = quantity_facts(component["quantity"], unit_displays)
    if component.get("valueSet"):
        value_set_id = component["valueSet"].rsplit("/", 1)[-1]
        value_set = read_member(archive, f"ValueSet-{value_set_id}")
        [include] = value_set["compose"]["include"]
        if value_set["url"] != component["valueSet"]:
            raise ValueError(f"Unexpected ValueSet for {profile['id']}.{component_id}")
        facts.update(result_facts(component, include["system"]))
    return facts


def measurement_facts(row, archive, unit_displays):
    profile = structure_definition(archive, row["profile"], "Observation")
    facts = {
        "id": row["id"],
        "title": row["title"],
        "profile": profile["url"],
        "code": coding(row["code"]),
        "valueKind": row["valueKind"],
        "components": [
            component_facts(component, profile, archive, unit_displays)
            for component in row.get("components", [])
        ],
    }
    if row.get("category"):
        facts["category"] = coding(row["category"])
    if row.get("quantity"):
        facts["quantity"] = quantity_facts(row["quantity"], unit_displays)
    if row.get("requiredCodings"):
        facts["requiredCodings"] = [coding(value) for value in row["requiredCodings"]]
    if row.get("valueSet"):
        facts.update(result_facts(row, row["resultCodeSystem"]))
    return facts


def extension_facts(profile):
    resolved = {element["id"]: element for element in profile["snapshot"]["element"]}
    for element in profile["differential"]["element"]:
        if not element["path"].endswith(".extension") or "sliceName" not in element:
            continue
        slice_id = element["id"]
        slice_ = resolved[slice_id]
        coding_id = f"{slice_id}.value[x]:valueCoding"
        system = resolved.get(f"{coding_id}.system", {}).get("fixedUri")
        code = resolved.get(f"{coding_id}.code", {}).get("fixedCode")
        for type_ in slice_["type"]:
            for canonical in type_.get("profile", []):
                url, _, version = canonical.partition("|")
                yield {
                    "path": slice_["path"],
                    "name": slice_["sliceName"],
                    "url": url,
                    **({"version": version} if version else {}),
                    "min": slice_["min"],
                    "max": slice_["max"],
                    **({"fixedValueCoding": {"system": system, "code": code}} if system and code else {}),
                }


def example_unit_displays(archive, extensions):
    [unit_option_url] = [
        extension["url"] for extension in extensions
        if extension["path"] == "Questionnaire.item.extension" and extension["name"] == "unitOption"
    ]
    example = read_member(archive, "examples/Questionnaire-GroveHomeVitalsExample")
    displays = {}
    items = list(example["item"])
    while items:
        item = items.pop()
        items.extend(item.get("item", []))
        for extension in item.get("extension", []):
            if extension["url"] != unit_option_url:
                continue
            value = extension["valueCoding"]
            if "display" in value:
                key = (value["system"], value["code"])
                if displays.setdefault(key, value["display"]) != value["display"]:
                    raise ValueError(f"Conflicting unitOption displays in Home Vitals for {key}")
    return displays


def prepare(repo, validator, release_packages):
    manifest = json.loads((validator / "manifest.json").read_bytes())
    revision, version, archive_directory = verified_source(repo, validator, manifest, release_packages)
    source = git(repo, "show", f"{revision}:{CATALOG}")
    catalog = json.loads(source)
    fhir_version = catalog["fhirVersion"]
    questionnaire_bytes, questionnaire_package = package_archive(archive_directory, manifest, "questionnaire", version)
    mobile_bytes, mobile_package = package_archive(archive_directory, manifest, "mobile", version)
    with (
        tarfile.open(fileobj=io.BytesIO(questionnaire_bytes), mode="r:gz") as questionnaire,
        tarfile.open(fileobj=io.BytesIO(mobile_bytes), mode="r:gz") as mobile,
    ):
        verify_package(questionnaire, questionnaire_package, fhir_version)
        verify_package(mobile, mobile_package, fhir_version)
        profile = structure_definition(questionnaire, "grove-questionnaire", "Questionnaire")
        response = structure_definition(questionnaire, "grove-questionnaire-response", "QuestionnaireResponse")
        extensions = list(extension_facts(profile))
        unit_displays = example_unit_displays(questionnaire, extensions)
        rows = sorted(catalog["measurements"], key=lambda row: row["id"])
        return {
            "revision": revision,
            "fhirVersion": fhir_version,
            "catalog": {"path": CATALOG, "sha256": hashlib.sha256(source).hexdigest()},
            "packages": {"questionnaire": questionnaire_package, "mobile": mobile_package},
            "profiles": {"questionnaire": profile["url"], "questionnaireResponse": response["url"]},
            "questionnaireSubjectType": questionnaire_subject_type(profile),
            "extensions": extensions,
            "coverage": [{"id": row["id"], "status": row["coverage"]["questionnaire"]} for row in rows],
            "measurements": [
                measurement_facts(row, mobile, unit_displays) for row in rows
                if row["coverage"]["questionnaire"] == "supported"
            ],
        }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("guide_repo", type=Path, help="grove-fhir checkout with the signed revision")
    parser.add_argument("validator", type=Path, help="TroveInfrastructure/validator with the pinned input manifest")
    parser.add_argument(
        "--release-packages", type=Path,
        help="Packages directory populated by the validator fetch step for a signed guide release",
    )
    parser.add_argument("--check", action="store_true", help="Compare the generated data byte for byte")
    args = parser.parse_args()
    output = (json.dumps(prepare(args.guide_repo, args.validator, args.release_packages), ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    if args.check:
        if not DESTINATION.is_file() or DESTINATION.read_bytes() != output:
            parser.exit(1, f"{DESTINATION.name} differs from the pinned sources\n")
    else:
        DESTINATION.write_bytes(output)


if __name__ == "__main__":
    main()
