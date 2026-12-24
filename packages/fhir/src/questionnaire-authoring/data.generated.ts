//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run `pnpm run generate:authoring` after changing the generator or grove-fhir.json.
//

import type { QuestionnaireAuthoringData } from "./schemas.js";

/** The Questionnaire authoring facts of the Grove FHIR 0.10.0 release. */
export const questionnaireAuthoringData: QuestionnaireAuthoringData = {
  revision: "9c640937afaae15933bd40e08262b739cd663ceb",
  fhirVersion: "4.0.1",
  catalog: {
    path: "catalog/measurement-catalog.json",
    sha256: "9cd41f7b00f15e3f5125a957c26e60489b331ac98b9f6ac1085dfd1f030a2832",
  },
  packages: {
    questionnaire: {
      id: "org.grovealliance.fhir.questionnaire",
      version: "0.10.0",
      sha256:
        "f1967e2a19041f3943f3aa7c0dfa55e931e5adf14914d8c00db03de06cb06dc4",
    },
    mobile: {
      id: "org.grovealliance.fhir.mobile",
      version: "0.10.0",
      sha256:
        "7fe41b6cabb711196749bad18bed23199d4cfdd00601f71a1a9162f1de39a336",
    },
  },
  profiles: {
    questionnaire:
      "https://grovealliance.org/fhir/questionnaire/StructureDefinition/grove-questionnaire",
    questionnaireResponse:
      "https://grovealliance.org/fhir/questionnaire/StructureDefinition/grove-questionnaire-response",
  },
  questionnaireSubjectType: "Patient",
  extensions: [
    {
      path: "Questionnaire.extension",
      name: "terminologyServer",
      url: "http://hl7.org/fhir/StructureDefinition/preferredTerminologyServer",
      version: "5.3.0-ballot-tc1",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.extension",
      name: "versionAlgorithm",
      url: "http://hl7.org/fhir/StructureDefinition/artifact-versionAlgorithm",
      version: "5.3.0-ballot-tc1",
      min: 1,
      max: "1",
      fixedValueCoding: {
        system: "http://hl7.org/fhir/version-algorithm",
        code: "semver",
      },
    },
    {
      path: "Questionnaire.extension",
      name: "copyrightLabel",
      url: "http://hl7.org/fhir/StructureDefinition/artifact-copyrightLabel",
      version: "5.3.0-ballot-tc1",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.extension",
      name: "designNote",
      url: "http://hl7.org/fhir/StructureDefinition/designNote",
      version: "5.3.0-ballot-tc1",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.extension",
      name: "performerType",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-performerType",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.extension",
      name: "assemble-expectation",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-assemble-expectation",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.extension",
      name: "variable",
      url: "http://hl7.org/fhir/StructureDefinition/variable",
      version: "5.4.0",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.extension",
      name: "targetConstraint",
      url: "http://hl7.org/fhir/StructureDefinition/targetConstraint",
      version: "5.4.0",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.subjectType.extension",
      name: "subjectType",
      url: "http://hl7.org/fhir/5.0/StructureDefinition/extension-Questionnaire.subjectType",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.item.extension",
      name: "hidden",
      url: "http://hl7.org/fhir/StructureDefinition/questionnaire-hidden",
      version: "5.3.0-ballot-tc1",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "terminologyServer",
      url: "http://hl7.org/fhir/StructureDefinition/preferredTerminologyServer",
      version: "5.3.0-ballot-tc1",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.item.extension",
      name: "disabledDisplay",
      url: "http://hl7.org/fhir/5.0/StructureDefinition/extension-Questionnaire.item.disabledDisplay",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "answerConstraint",
      url: "http://hl7.org/fhir/5.0/StructureDefinition/extension-Questionnaire.item.answerConstraint",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "designNote",
      url: "http://hl7.org/fhir/StructureDefinition/designNote",
      version: "5.3.0-ballot-tc1",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "itemOptionalDisplay",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-optionalDisplay",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "variable",
      url: "http://hl7.org/fhir/StructureDefinition/variable",
      version: "5.4.0",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.item.extension",
      name: "enableWhenExpression",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-enableWhenExpression",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "initialExpression",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-initialExpression",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "calculatedExpression",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-calculatedExpression",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "targetConstraint",
      url: "http://hl7.org/fhir/StructureDefinition/targetConstraint",
      version: "5.4.0",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.item.extension",
      name: "minLength",
      url: "http://hl7.org/fhir/StructureDefinition/minLength",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "minValue",
      url: "http://hl7.org/fhir/StructureDefinition/minValue",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "maxValue",
      url: "http://hl7.org/fhir/StructureDefinition/maxValue",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "minQuantity",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-minQuantity",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "maxQuantity",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-maxQuantity",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "maxDecimalPlaces",
      url: "http://hl7.org/fhir/StructureDefinition/maxDecimalPlaces",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "unit",
      url: "http://hl7.org/fhir/StructureDefinition/questionnaire-unit",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "observationExtract",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-observationExtract",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "observationExtractCategory",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-observation-extract-category",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.item.extension",
      name: "definitionExtract",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-definitionExtract",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "definitionExtractValue",
      url: "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-definitionExtractValue",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.item.extension",
      name: "unitOption",
      url: "http://hl7.org/fhir/StructureDefinition/questionnaire-unitOption",
      version: "5.4.0",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.item.extension",
      name: "unitValueSet",
      url: "http://hl7.org/fhir/StructureDefinition/questionnaire-unitValueSet",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "minOccurs",
      url: "http://hl7.org/fhir/StructureDefinition/questionnaire-minOccurs",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "maxOccurs",
      url: "http://hl7.org/fhir/StructureDefinition/questionnaire-maxOccurs",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.extension",
      name: "mimeType",
      url: "http://hl7.org/fhir/StructureDefinition/mimeType",
      version: "5.4.0",
      min: 0,
      max: "*",
    },
    {
      path: "Questionnaire.item.extension",
      name: "maxSize",
      url: "http://hl7.org/fhir/StructureDefinition/maxSize",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.answerOption.extension",
      name: "optionExclusive",
      url: "http://hl7.org/fhir/StructureDefinition/questionnaire-optionExclusive",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.answerOption.extension",
      name: "itemWeight",
      url: "http://hl7.org/fhir/StructureDefinition/itemWeight",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
    {
      path: "Questionnaire.item.answerOption.value[x].extension",
      name: "itemWeight",
      url: "http://hl7.org/fhir/StructureDefinition/itemWeight",
      version: "5.4.0",
      min: 0,
      max: "1",
    },
  ],
  coverage: [
    { id: "active-energy", status: "deferred" },
    { id: "apple-exercise-time", status: "platform-exclusive" },
    { id: "apple-move-time", status: "platform-exclusive" },
    { id: "apple-stand-hour", status: "platform-exclusive" },
    { id: "apple-stand-time", status: "platform-exclusive" },
    { id: "atrial-fibrillation-burden", status: "platform-exclusive" },
    { id: "audiogram-panel", status: "platform-exclusive" },
    { id: "basal-body-temperature", status: "supported" },
    { id: "basal-energy", status: "deferred" },
    { id: "basal-metabolic-rate", status: "platform-exclusive" },
    { id: "biological-sex", status: "platform-exclusive" },
    { id: "bladder-incontinence", status: "platform-exclusive" },
    { id: "bleeding-after-menopause", status: "platform-exclusive" },
    { id: "bleeding-after-pregnancy", status: "platform-exclusive" },
    { id: "bleeding-during-pregnancy", status: "platform-exclusive" },
    { id: "blood-alcohol-content", status: "platform-exclusive" },
    { id: "blood-glucose-unspecified-specimen", status: "supported" },
    { id: "blood-pressure", status: "supported" },
    { id: "blood-type", status: "platform-exclusive" },
    { id: "body-fat-mass", status: "platform-exclusive" },
    { id: "body-fat-percentage", status: "supported" },
    { id: "body-height", status: "supported" },
    { id: "body-temperature", status: "supported" },
    { id: "body-water-mass", status: "supported" },
    { id: "body-weight", status: "supported" },
    { id: "bone-mass", status: "supported" },
    { id: "cervical-mucus-quality", status: "supported" },
    { id: "contraceptive-use", status: "platform-exclusive" },
    { id: "corrected-qt-interval", status: "platform-exclusive" },
    { id: "cycling-cadence", status: "supported" },
    { id: "cycling-functional-threshold-power", status: "platform-exclusive" },
    { id: "date-of-birth", status: "platform-exclusive" },
    { id: "deep-sleep-duration", status: "deferred" },
    { id: "dietary-biotin", status: "deferred" },
    { id: "dietary-caffeine", status: "deferred" },
    { id: "dietary-calcium", status: "deferred" },
    { id: "dietary-carbohydrates", status: "deferred" },
    { id: "dietary-chloride", status: "deferred" },
    { id: "dietary-cholesterol", status: "deferred" },
    { id: "dietary-chromium", status: "deferred" },
    { id: "dietary-copper", status: "deferred" },
    { id: "dietary-energy", status: "deferred" },
    { id: "dietary-energy-from-fat", status: "platform-exclusive" },
    { id: "dietary-fat-monounsaturated", status: "deferred" },
    { id: "dietary-fat-polyunsaturated", status: "deferred" },
    { id: "dietary-fat-saturated", status: "deferred" },
    { id: "dietary-fat-total", status: "deferred" },
    { id: "dietary-fat-trans", status: "platform-exclusive" },
    { id: "dietary-fat-unsaturated", status: "platform-exclusive" },
    { id: "dietary-fiber", status: "deferred" },
    { id: "dietary-folate", status: "deferred" },
    { id: "dietary-folic-acid", status: "platform-exclusive" },
    { id: "dietary-iodine", status: "deferred" },
    { id: "dietary-iron", status: "deferred" },
    { id: "dietary-magnesium", status: "deferred" },
    { id: "dietary-manganese", status: "deferred" },
    { id: "dietary-molybdenum", status: "deferred" },
    { id: "dietary-niacin", status: "deferred" },
    { id: "dietary-pantothenic-acid", status: "deferred" },
    { id: "dietary-phosphorus", status: "deferred" },
    { id: "dietary-potassium", status: "deferred" },
    { id: "dietary-protein", status: "deferred" },
    { id: "dietary-riboflavin", status: "deferred" },
    { id: "dietary-selenium", status: "deferred" },
    { id: "dietary-sodium", status: "deferred" },
    { id: "dietary-sugar", status: "deferred" },
    { id: "dietary-thiamin", status: "deferred" },
    { id: "dietary-vitamin-a", status: "deferred" },
    { id: "dietary-vitamin-b12", status: "deferred" },
    { id: "dietary-vitamin-b6", status: "deferred" },
    { id: "dietary-vitamin-c", status: "deferred" },
    { id: "dietary-vitamin-d", status: "deferred" },
    { id: "dietary-vitamin-e", status: "deferred" },
    { id: "dietary-vitamin-k", status: "deferred" },
    { id: "dietary-zinc", status: "deferred" },
    { id: "distance", status: "deferred" },
    { id: "electrodermal-activity", status: "supported" },
    { id: "elevation-gained", status: "platform-exclusive" },
    { id: "environmental-audio-exposure", status: "platform-exclusive" },
    {
      id: "environmental-audio-exposure-notification",
      status: "platform-exclusive",
    },
    { id: "environmental-sound-reduction", status: "platform-exclusive" },
    { id: "extracellular-water-mass", status: "platform-exclusive" },
    { id: "fitzpatrick-skin-type", status: "platform-exclusive" },
    { id: "flights-climbed", status: "deferred" },
    { id: "fluid-intake", status: "deferred" },
    { id: "food-correlation", status: "platform-exclusive" },
    { id: "forced-expiratory-volume-1", status: "platform-exclusive" },
    { id: "forced-vital-capacity", status: "platform-exclusive" },
    { id: "gad7-assessment", status: "platform-exclusive" },
    { id: "handwashing-session", status: "platform-exclusive" },
    { id: "headphone-audio-exposure", status: "platform-exclusive" },
    {
      id: "headphone-audio-exposure-notification",
      status: "platform-exclusive",
    },
    { id: "heart-rate", status: "supported" },
    { id: "heart-rate-recovery-one-minute", status: "platform-exclusive" },
    { id: "heart-rate-variability-rmssd", status: "supported" },
    { id: "heart-rate-variability-sdnn", status: "supported" },
    { id: "high-heart-rate-notification", status: "platform-exclusive" },
    { id: "hypertension-notification", status: "platform-exclusive" },
    { id: "infrequent-menstrual-cycles", status: "platform-exclusive" },
    { id: "inhaler-usage", status: "platform-exclusive" },
    { id: "insulin-delivery", status: "platform-exclusive" },
    { id: "intermenstrual-bleeding", status: "supported" },
    { id: "intracellular-water-mass", status: "platform-exclusive" },
    { id: "irregular-heart-rhythm-notification", status: "platform-exclusive" },
    { id: "irregular-menstrual-cycles", status: "platform-exclusive" },
    { id: "lactation-status", status: "platform-exclusive" },
    { id: "lean-body-mass", status: "supported" },
    { id: "light-sleep-duration", status: "deferred" },
    { id: "low-cardio-fitness-notification", status: "platform-exclusive" },
    { id: "low-heart-rate-notification", status: "platform-exclusive" },
    { id: "menopausal-state", status: "platform-exclusive" },
    { id: "menstruation-flow", status: "supported" },
    { id: "menstruation-period", status: "platform-exclusive" },
    { id: "mindfulness-session", status: "deferred" },
    { id: "muscle-mass", status: "platform-exclusive" },
    { id: "number-of-alcoholic-beverages", status: "platform-exclusive" },
    { id: "number-of-times-fallen", status: "platform-exclusive" },
    { id: "oura-cardiovascular-age", status: "platform-exclusive" },
    { id: "oura-readiness-score", status: "platform-exclusive" },
    { id: "ovulation-test-result", status: "supported" },
    { id: "oxygen-saturation", status: "supported" },
    { id: "oxygen-saturation-daily-average", status: "deferred" },
    { id: "peak-expiratory-flow-rate", status: "platform-exclusive" },
    { id: "peripheral-perfusion-index", status: "platform-exclusive" },
    { id: "persistent-intermenstrual-bleeding", status: "platform-exclusive" },
    { id: "phq9-assessment", status: "platform-exclusive" },
    { id: "physical-effort", status: "platform-exclusive" },
    { id: "power", status: "supported" },
    { id: "pr-interval", status: "platform-exclusive" },
    { id: "pregnancy-status", status: "platform-exclusive" },
    { id: "pregnancy-test-result", status: "platform-exclusive" },
    { id: "progesterone-test-result", status: "platform-exclusive" },
    { id: "prolonged-menstrual-periods", status: "platform-exclusive" },
    { id: "qrs-duration", status: "platform-exclusive" },
    { id: "qt-interval", status: "platform-exclusive" },
    { id: "rem-sleep-duration", status: "deferred" },
    { id: "respiratory-rate", status: "supported" },
    { id: "respiratory-rate-average", status: "deferred" },
    { id: "resting-heart-rate", status: "supported" },
    { id: "resting-heart-rate-daily-average", status: "platform-exclusive" },
    { id: "running-ground-contact-time", status: "platform-exclusive" },
    { id: "running-stride-length", status: "platform-exclusive" },
    { id: "running-vertical-oscillation", status: "platform-exclusive" },
    { id: "sexual-activity", status: "supported" },
    { id: "six-minute-walk-test-distance", status: "platform-exclusive" },
    { id: "skin-temperature", status: "supported" },
    { id: "sleep-apnea-notification", status: "platform-exclusive" },
    { id: "sleep-awake-duration", status: "deferred" },
    { id: "sleep-duration", status: "deferred" },
    { id: "sleep-heart-rate", status: "deferred" },
    { id: "sleep-stage", status: "deferred" },
    { id: "sleeping-breathing-disturbances", status: "platform-exclusive" },
    { id: "speed", status: "supported" },
    { id: "stair-ascent-speed", status: "platform-exclusive" },
    { id: "stair-descent-speed", status: "platform-exclusive" },
    { id: "state-of-mind", status: "platform-exclusive" },
    { id: "step-cadence", status: "platform-exclusive" },
    { id: "step-count", status: "deferred" },
    { id: "swimming-stroke-count", status: "platform-exclusive" },
    { id: "symptom-abdominal-cramps", status: "platform-exclusive" },
    { id: "symptom-acne", status: "platform-exclusive" },
    { id: "symptom-appetite-changes", status: "platform-exclusive" },
    { id: "symptom-bloating", status: "platform-exclusive" },
    { id: "symptom-breast-pain", status: "platform-exclusive" },
    { id: "symptom-chest-tightness-or-pain", status: "platform-exclusive" },
    { id: "symptom-chills", status: "platform-exclusive" },
    { id: "symptom-constipation", status: "platform-exclusive" },
    { id: "symptom-coughing", status: "platform-exclusive" },
    { id: "symptom-diarrhea", status: "platform-exclusive" },
    { id: "symptom-dizziness", status: "platform-exclusive" },
    { id: "symptom-dry-skin", status: "platform-exclusive" },
    { id: "symptom-fainting", status: "platform-exclusive" },
    { id: "symptom-fatigue", status: "platform-exclusive" },
    { id: "symptom-fever", status: "platform-exclusive" },
    { id: "symptom-generalized-body-ache", status: "platform-exclusive" },
    { id: "symptom-hair-loss", status: "platform-exclusive" },
    { id: "symptom-headache", status: "platform-exclusive" },
    { id: "symptom-heartburn", status: "platform-exclusive" },
    { id: "symptom-hot-flashes", status: "platform-exclusive" },
    { id: "symptom-loss-of-smell", status: "platform-exclusive" },
    { id: "symptom-loss-of-taste", status: "platform-exclusive" },
    { id: "symptom-lower-back-pain", status: "platform-exclusive" },
    { id: "symptom-memory-lapse", status: "platform-exclusive" },
    { id: "symptom-mood-changes", status: "platform-exclusive" },
    { id: "symptom-nausea", status: "platform-exclusive" },
    { id: "symptom-night-sweats", status: "platform-exclusive" },
    { id: "symptom-pelvic-pain", status: "platform-exclusive" },
    {
      id: "symptom-rapid-pounding-or-fluttering-heartbeat",
      status: "platform-exclusive",
    },
    { id: "symptom-runny-nose", status: "platform-exclusive" },
    { id: "symptom-shortness-of-breath", status: "platform-exclusive" },
    { id: "symptom-sinus-congestion", status: "platform-exclusive" },
    { id: "symptom-skipped-heartbeat", status: "platform-exclusive" },
    { id: "symptom-sleep-changes", status: "platform-exclusive" },
    { id: "symptom-sore-throat", status: "platform-exclusive" },
    { id: "symptom-vomiting", status: "platform-exclusive" },
    { id: "symptom-wheezing", status: "platform-exclusive" },
    { id: "time-in-daylight", status: "platform-exclusive" },
    { id: "toothbrushing-session", status: "platform-exclusive" },
    { id: "total-energy", status: "platform-exclusive" },
    { id: "underwater-depth", status: "platform-exclusive" },
    { id: "uv-exposure", status: "platform-exclusive" },
    { id: "vaginal-dryness", status: "platform-exclusive" },
    { id: "vo2-max", status: "supported" },
    { id: "waist-circumference", status: "platform-exclusive" },
    { id: "walking-asymmetry", status: "platform-exclusive" },
    { id: "walking-double-support", status: "platform-exclusive" },
    { id: "walking-heart-rate-average", status: "platform-exclusive" },
    { id: "walking-speed", status: "platform-exclusive" },
    { id: "walking-steadiness", status: "platform-exclusive" },
    { id: "walking-steadiness-notification", status: "platform-exclusive" },
    { id: "walking-step-length", status: "platform-exclusive" },
    { id: "water-temperature", status: "platform-exclusive" },
    { id: "wheelchair-push-count", status: "deferred" },
    { id: "wheelchair-use", status: "platform-exclusive" },
    {
      id: "withings-atrial-fibrillation-notification-ecg",
      status: "platform-exclusive",
    },
    {
      id: "withings-atrial-fibrillation-notification-ppg",
      status: "platform-exclusive",
    },
    { id: "withings-nerve-health-score", status: "platform-exclusive" },
    { id: "withings-pulse-wave-velocity", status: "platform-exclusive" },
    { id: "withings-vascular-age", status: "platform-exclusive" },
    { id: "withings-visceral-fat-index", status: "platform-exclusive" },
    { id: "workout", status: "deferred" },
    { id: "workout-effort-score", status: "platform-exclusive" },
    { id: "workout-segment", status: "deferred" },
  ],
  measurements: [
    {
      id: "basal-body-temperature",
      title: "Grove Mobile Basal Body Temperature",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-basal-body-temperature",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "basal-body-temperature",
        display: "Basal body temperature",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "Cel",
        unit: "Cel",
      },
      components: [],
    },
    {
      id: "blood-glucose-unspecified-specimen",
      title: "Blood Glucose (Unspecified Specimen)",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-blood-glucose-unspecified-specimen",
      code: {
        system: "http://loinc.org",
        code: "2339-0",
        display: "Glucose [Mass/volume] in Blood",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "mg/dL",
        unit: "mg/dL",
      },
      components: [],
    },
    {
      id: "blood-pressure",
      title: "Grove Mobile Blood Pressure",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-blood-pressure",
      code: { system: "http://loinc.org", code: "85354-9" },
      category: {
        system: "http://terminology.hl7.org/CodeSystem/observation-category",
        code: "vital-signs",
        display: "Vital Signs",
      },
      valueKind: "components",
      components: [
        {
          id: "systolic",
          code: { system: "http://loinc.org", code: "8480-6" },
          cardinality: "1..1",
          quantity: {
            system: "http://unitsofmeasure.org",
            code: "mm[Hg]",
            unit: "mmHg",
            authoringDisplay: "mm[Hg]",
          },
        },
        {
          id: "diastolic",
          code: { system: "http://loinc.org", code: "8462-4" },
          cardinality: "1..1",
          quantity: {
            system: "http://unitsofmeasure.org",
            code: "mm[Hg]",
            unit: "mmHg",
            authoringDisplay: "mm[Hg]",
          },
        },
      ],
    },
    {
      id: "body-fat-percentage",
      title: "Body Fat Percentage",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-body-fat-percentage",
      code: {
        system: "http://loinc.org",
        code: "41982-0",
        display: "Percentage of body fat Measured",
      },
      valueKind: "quantity",
      quantity: { system: "http://unitsofmeasure.org", code: "%", unit: "%" },
      components: [],
    },
    {
      id: "body-height",
      title: "Grove Mobile Body Height",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-body-height",
      code: { system: "http://loinc.org", code: "8302-2" },
      category: {
        system: "http://terminology.hl7.org/CodeSystem/observation-category",
        code: "vital-signs",
        display: "Vital Signs",
      },
      valueKind: "quantity",
      quantity: { system: "http://unitsofmeasure.org", code: "cm", unit: "cm" },
      components: [],
    },
    {
      id: "body-temperature",
      title: "Grove Mobile Body Temperature",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-body-temperature",
      code: { system: "http://loinc.org", code: "8310-5" },
      category: {
        system: "http://terminology.hl7.org/CodeSystem/observation-category",
        code: "vital-signs",
        display: "Vital Signs",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "Cel",
        unit: "Cel",
      },
      components: [],
    },
    {
      id: "body-water-mass",
      title: "Body Water Mass",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-body-water-mass",
      code: {
        system: "http://loinc.org",
        code: "101683-1",
        display: "Body water mass",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "kg",
        unit: "kg",
        authoringDisplay: "kg",
      },
      components: [],
    },
    {
      id: "body-weight",
      title: "Grove Mobile Body Weight",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-body-weight",
      code: { system: "http://loinc.org", code: "29463-7" },
      category: {
        system: "http://terminology.hl7.org/CodeSystem/observation-category",
        code: "vital-signs",
        display: "Vital Signs",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "kg",
        unit: "kg",
        authoringDisplay: "kg",
      },
      components: [],
    },
    {
      id: "bone-mass",
      title: "Bone Mass",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-bone-mass",
      code: {
        system: "http://loinc.org",
        code: "101685-6",
        display: "Body bone mass",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "kg",
        unit: "kg",
        authoringDisplay: "kg",
      },
      components: [],
    },
    {
      id: "cervical-mucus-quality",
      title: "Cervical Mucus Quality",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-cervical-mucus-quality",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "cervical-mucus-quality",
        display: "Cervical mucus quality",
      },
      valueKind: "codeableConcept",
      valueSet:
        "https://grovealliance.org/fhir/mobile/ValueSet/grove-cervical-mucus-quality",
      resultCodes: [
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-cervical-mucus-quality",
          code: "dry",
          display: "Dry",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-cervical-mucus-quality",
          code: "sticky",
          display: "Sticky",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-cervical-mucus-quality",
          code: "creamy",
          display: "Creamy",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-cervical-mucus-quality",
          code: "watery",
          display: "Watery",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-cervical-mucus-quality",
          code: "egg-white",
          display: "Egg white",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-cervical-mucus-quality",
          code: "unusual",
          display: "Unusual",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-cervical-mucus-quality",
          code: "unknown",
          display: "Unknown",
        },
      ],
      components: [
        {
          id: "sensation",
          code: {
            system:
              "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
            code: "cervical-mucus-sensation",
            display: "Cervical mucus sensation",
          },
          cardinality: "0..1",
          valueSet:
            "https://grovealliance.org/fhir/mobile/ValueSet/grove-cervical-mucus-sensation",
          resultCodes: [
            {
              system:
                "https://grovealliance.org/fhir/mobile/CodeSystem/grove-cervical-mucus-sensation",
              code: "light",
              display: "Light",
            },
            {
              system:
                "https://grovealliance.org/fhir/mobile/CodeSystem/grove-cervical-mucus-sensation",
              code: "medium",
              display: "Medium",
            },
            {
              system:
                "https://grovealliance.org/fhir/mobile/CodeSystem/grove-cervical-mucus-sensation",
              code: "heavy",
              display: "Heavy",
            },
          ],
        },
      ],
    },
    {
      id: "cycling-cadence",
      title: "Cycling Cadence",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-cycling-cadence",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "cycling-cadence",
        display: "Cycling cadence",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "/min",
        unit: "revolutions/minute",
      },
      components: [],
    },
    {
      id: "electrodermal-activity",
      title: "Electrodermal Activity",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-electrodermal-activity",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "electrodermal-activity",
        display: "Electrodermal activity",
      },
      valueKind: "quantity",
      quantity: { system: "http://unitsofmeasure.org", code: "uS", unit: "uS" },
      components: [],
    },
    {
      id: "heart-rate",
      title: "Grove Mobile Heart Rate",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-heart-rate",
      code: { system: "http://loinc.org", code: "8867-4" },
      category: {
        system: "http://terminology.hl7.org/CodeSystem/observation-category",
        code: "vital-signs",
        display: "Vital Signs",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "/min",
        unit: "beats/minute",
      },
      components: [],
    },
    {
      id: "heart-rate-variability-rmssd",
      title: "Heart Rate Variability RMSSD",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-heart-rate-variability-rmssd",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "heart-rate-variability-rmssd",
        display: "Heart rate variability RMSSD",
      },
      valueKind: "quantity",
      quantity: { system: "http://unitsofmeasure.org", code: "ms", unit: "ms" },
      components: [],
    },
    {
      id: "heart-rate-variability-sdnn",
      title: "Heart Rate Variability SDNN",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-heart-rate-variability-sdnn",
      code: {
        system: "http://loinc.org",
        code: "112429-6",
        display: "Heart rate variability SDNN [Time]",
      },
      valueKind: "quantity",
      quantity: { system: "http://unitsofmeasure.org", code: "ms", unit: "ms" },
      components: [],
    },
    {
      id: "intermenstrual-bleeding",
      title: "Intermenstrual Bleeding",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-intermenstrual-bleeding",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "intermenstrual-bleeding",
        display: "Intermenstrual bleeding",
      },
      valueKind: "codeableConcept",
      valueSet:
        "https://grovealliance.org/fhir/mobile/ValueSet/grove-intermenstrual-bleeding",
      resultCodes: [
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-intermenstrual-bleeding",
          code: "present",
          display: "Present",
        },
      ],
      components: [],
    },
    {
      id: "lean-body-mass",
      title: "Lean Body Mass",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-lean-body-mass",
      code: {
        system: "http://loinc.org",
        code: "91557-9",
        display: "Lean body weight",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "kg",
        unit: "kg",
        authoringDisplay: "kg",
      },
      components: [],
    },
    {
      id: "menstruation-flow",
      title: "Menstruation Flow",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-menstruation-flow",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "menstruation-flow",
        display: "Menstruation flow",
      },
      valueKind: "codeableConcept",
      valueSet:
        "https://grovealliance.org/fhir/mobile/ValueSet/grove-menstruation-flow",
      resultCodes: [
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-menstruation-flow",
          code: "unspecified",
          display: "Unspecified",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-menstruation-flow",
          code: "light",
          display: "Light",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-menstruation-flow",
          code: "medium",
          display: "Medium",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-menstruation-flow",
          code: "heavy",
          display: "Heavy",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-menstruation-flow",
          code: "none",
          display: "None",
        },
      ],
      components: [
        {
          id: "cycleStart",
          code: {
            system:
              "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
            code: "menstrual-cycle-start",
            display: "Menstrual cycle start",
          },
          cardinality: "0..1",
          valueSet:
            "https://grovealliance.org/fhir/mobile/ValueSet/grove-menstrual-cycle-start",
          resultCodes: [
            {
              system:
                "https://grovealliance.org/fhir/mobile/CodeSystem/grove-menstrual-cycle-start",
              code: "cycle-start",
              display: "Cycle start",
            },
            {
              system:
                "https://grovealliance.org/fhir/mobile/CodeSystem/grove-menstrual-cycle-start",
              code: "not-cycle-start",
              display: "Not cycle start",
            },
          ],
        },
      ],
    },
    {
      id: "ovulation-test-result",
      title: "Ovulation Test Result",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-ovulation-test-result",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "ovulation-test-result",
        display: "Ovulation test result",
      },
      valueKind: "codeableConcept",
      valueSet:
        "https://grovealliance.org/fhir/mobile/ValueSet/grove-ovulation-test-result",
      resultCodes: [
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-ovulation-test-result",
          code: "negative",
          display: "Negative",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-ovulation-test-result",
          code: "high-fertility",
          display: "High fertility",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-ovulation-test-result",
          code: "luteinizing-hormone-surge",
          display: "Luteinizing hormone surge",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-ovulation-test-result",
          code: "indeterminate",
          display: "Indeterminate",
        },
      ],
      components: [],
    },
    {
      id: "oxygen-saturation",
      title: "Grove Mobile Oxygen Saturation",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-oxygen-saturation",
      code: { system: "http://loinc.org", code: "2708-6" },
      category: {
        system: "http://terminology.hl7.org/CodeSystem/observation-category",
        code: "vital-signs",
        display: "Vital Signs",
      },
      valueKind: "quantity",
      quantity: { system: "http://unitsofmeasure.org", code: "%", unit: "%" },
      components: [],
    },
    {
      id: "power",
      title: "Power",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-power",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "power",
        display: "Power",
      },
      valueKind: "quantity",
      quantity: { system: "http://unitsofmeasure.org", code: "W", unit: "W" },
      components: [],
    },
    {
      id: "respiratory-rate",
      title: "Grove Mobile Respiratory Rate",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-respiratory-rate",
      code: { system: "http://loinc.org", code: "9279-1" },
      category: {
        system: "http://terminology.hl7.org/CodeSystem/observation-category",
        code: "vital-signs",
        display: "Vital Signs",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "/min",
        unit: "breaths/minute",
      },
      components: [],
    },
    {
      id: "resting-heart-rate",
      title: "Resting Heart Rate",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-resting-heart-rate",
      code: {
        system: "http://loinc.org",
        code: "40443-4",
        display: "Heart rate --resting",
      },
      category: {
        system: "http://terminology.hl7.org/CodeSystem/observation-category",
        code: "vital-signs",
        display: "Vital Signs",
      },
      requiredCodings: [
        { system: "http://loinc.org", code: "8867-4", display: "Heart rate" },
      ],
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "/min",
        unit: "beats/minute",
      },
      components: [],
    },
    {
      id: "sexual-activity",
      title: "Sexual Activity",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-sexual-activity",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "sexual-activity",
        display: "Sexual activity",
      },
      valueKind: "codeableConcept",
      valueSet:
        "https://grovealliance.org/fhir/mobile/ValueSet/grove-sexual-activity",
      resultCodes: [
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-sexual-activity",
          code: "protected",
          display: "Protection used",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-sexual-activity",
          code: "unprotected",
          display: "Protection not used",
        },
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-sexual-activity",
          code: "unknown",
          display: "Unknown",
        },
      ],
      components: [],
    },
    {
      id: "skin-temperature",
      title: "Skin Temperature",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-skin-temperature",
      code: {
        system: "http://loinc.org",
        code: "61008-9",
        display: "Body surface temperature",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "Cel",
        unit: "Cel",
      },
      components: [],
    },
    {
      id: "speed",
      title: "Speed",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-speed",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "speed",
        display: "Speed",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "m/s",
        unit: "m/s",
      },
      components: [],
    },
    {
      id: "vo2-max",
      title: "VO2 Max",
      profile:
        "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-vo2-max",
      code: {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "vo2-max",
        display: "VO2 max",
      },
      valueKind: "quantity",
      quantity: {
        system: "http://unitsofmeasure.org",
        code: "mL/kg/min",
        unit: "mL/kg/min",
      },
      components: [],
    },
  ],
};
