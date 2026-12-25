//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run `pnpm run generate:providers` after changing the generator or grove-fhir.json.
//

import type { Measurement, ProviderSources } from "./contract.js";

/** The guide's codes for a source element without an output, which a producer reports. */
export type OmissionDiagnostic =
  | "mobile-input.unclassified"
  | "mobile-input.unsupported-source-type"
  | "mobile-input.intentionally-unsupported-source-type"
  | "mobile-input.not-yet-convertible"
  | "mobile-input.platform-exclusive-source-type"
  | "mobile-input.value-shape-invalid"
  | "mobile-input.value-outside-domain"
  | "mobile-input.unsupported-source-value"
  | "mobile-input.required-metadata-missing"
  | "mobile-input.required-component-missing"
  | "mobile-input.effective-period-invalid"
  | "mobile-input.conversion-instant-precedes-source-version"
  | "mobile-input.text-not-unicode-scalar"
  | "mobile-input.native-identifier-invalid"
  | "mobile-input.recording-payload-too-large"
  | "mobile-input.empty-recording-series";

/** The measurements the connected providers report, from the Grove FHIR catalogs. */
export const measurements: Readonly<Record<string, Measurement>> = {
  "active-energy": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-active-energy",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "active-energy-burned",
        display: "Active energy burned",
      },
    ],
    effective: "Period",
    quantity: {
      unit: { unit: "kcal", system: "http://unitsofmeasure.org", code: "kcal" },
      minimum: 0,
    },
  },
  "basal-energy": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-basal-energy",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "basal-energy-burned",
        display: "Basal energy burned",
      },
    ],
    effective: "Period",
    quantity: {
      unit: { unit: "kcal", system: "http://unitsofmeasure.org", code: "kcal" },
      minimum: 0,
    },
  },
  "blood-glucose-unspecified-specimen": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-blood-glucose-unspecified-specimen",
    codes: [
      {
        system: "http://loinc.org",
        code: "2339-0",
        display: "Glucose [Mass/volume] in Blood",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: {
        unit: "mg/dL",
        system: "http://unitsofmeasure.org",
        code: "mg/dL",
      },
      minimum: 0,
    },
  },
  "blood-pressure": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-blood-pressure",
    codes: [{ system: "http://loinc.org", code: "85354-9" }],
    category: {
      system: "http://terminology.hl7.org/CodeSystem/observation-category",
      code: "vital-signs",
      display: "Vital Signs",
    },
    effective: "dateTime",
    components: [
      {
        id: "systolic",
        code: { system: "http://loinc.org", code: "8480-6" },
        quantity: {
          unit: {
            unit: "mmHg",
            system: "http://unitsofmeasure.org",
            code: "mm[Hg]",
          },
          minimum: 0,
        },
      },
      {
        id: "diastolic",
        code: { system: "http://loinc.org", code: "8462-4" },
        quantity: {
          unit: {
            unit: "mmHg",
            system: "http://unitsofmeasure.org",
            code: "mm[Hg]",
          },
          minimum: 0,
        },
      },
    ],
  },
  "body-fat-mass": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-body-fat-mass",
    codes: [
      {
        system: "http://loinc.org",
        code: "73708-0",
        display: "Body fat [Mass] Calculated",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "kg", system: "http://unitsofmeasure.org", code: "kg" },
      minimum: 0,
    },
  },
  "body-fat-percentage": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-body-fat-percentage",
    codes: [
      {
        system: "http://loinc.org",
        code: "41982-0",
        display: "Percentage of body fat Measured",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "%", system: "http://unitsofmeasure.org", code: "%" },
      minimum: 0,
      maximum: 100,
    },
  },
  "body-height": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-body-height",
    codes: [{ system: "http://loinc.org", code: "8302-2" }],
    category: {
      system: "http://terminology.hl7.org/CodeSystem/observation-category",
      code: "vital-signs",
      display: "Vital Signs",
    },
    effective: "dateTime",
    quantity: {
      unit: { unit: "cm", system: "http://unitsofmeasure.org", code: "cm" },
      minimum: 0,
    },
  },
  "body-temperature": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-body-temperature",
    codes: [{ system: "http://loinc.org", code: "8310-5" }],
    category: {
      system: "http://terminology.hl7.org/CodeSystem/observation-category",
      code: "vital-signs",
      display: "Vital Signs",
    },
    effective: "dateTime",
    quantity: {
      unit: { unit: "Cel", system: "http://unitsofmeasure.org", code: "Cel" },
      minimum: -273.15,
    },
  },
  "body-water-mass": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-body-water-mass",
    codes: [
      {
        system: "http://loinc.org",
        code: "101683-1",
        display: "Body water mass",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "kg", system: "http://unitsofmeasure.org", code: "kg" },
      minimum: 0,
    },
  },
  "body-weight": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-body-weight",
    codes: [{ system: "http://loinc.org", code: "29463-7" }],
    category: {
      system: "http://terminology.hl7.org/CodeSystem/observation-category",
      code: "vital-signs",
      display: "Vital Signs",
    },
    effective: "dateTime",
    quantity: {
      unit: { unit: "kg", system: "http://unitsofmeasure.org", code: "kg" },
      minimum: 0,
    },
  },
  "bone-mass": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-bone-mass",
    codes: [
      {
        system: "http://loinc.org",
        code: "101685-6",
        display: "Body bone mass",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "kg", system: "http://unitsofmeasure.org", code: "kg" },
      minimum: 0,
    },
  },
  "corrected-qt-interval": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-corrected-qt-interval",
    codes: [
      {
        system: "http://loinc.org",
        code: "8636-3",
        display: "Q-T interval corrected",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "ms", system: "http://unitsofmeasure.org", code: "ms" },
      minimum: 0,
    },
  },
  "deep-sleep-duration": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-deep-sleep-duration",
    codes: [
      {
        system: "http://loinc.org",
        code: "93831-6",
        display: "Deep sleep duration",
      },
    ],
    effective: "Period",
    quantity: {
      unit: { unit: "min", system: "http://unitsofmeasure.org", code: "min" },
      minimum: 0,
    },
    method: {
      system:
        "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
      code: "session-total",
      display: "Session total",
    },
  },
  distance: {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-distance",
    codes: [{ system: "http://loinc.org", code: "103208-5" }],
    effective: "Period",
    quantity: {
      unit: { unit: "m", system: "http://unitsofmeasure.org", code: "m" },
      minimum: 0,
    },
  },
  "extracellular-water-mass": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-extracellular-water-mass",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/withings/CodeSystem/withings-measurement",
        code: "extracellular-water-mass",
        display: "Extracellular water mass",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "kg", system: "http://unitsofmeasure.org", code: "kg" },
      minimum: 0,
    },
  },
  "flights-climbed": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-flights-climbed",
    codes: [
      {
        system: "http://loinc.org",
        code: "100304-5",
        display: "Flights climbed [#] Reporting Period",
      },
    ],
    effective: "Period",
    quantity: {
      unit: {
        unit: "flights",
        system: "http://unitsofmeasure.org",
        code: "{flights}",
      },
      minimum: 0,
    },
  },
  "heart-rate": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-heart-rate",
    codes: [{ system: "http://loinc.org", code: "8867-4" }],
    category: {
      system: "http://terminology.hl7.org/CodeSystem/observation-category",
      code: "vital-signs",
      display: "Vital Signs",
    },
    effective: "dateTime-or-Period",
    quantity: {
      unit: {
        unit: "beats/minute",
        system: "http://unitsofmeasure.org",
        code: "/min",
      },
      minimum: 0,
    },
  },
  "heart-rate-variability-rmssd": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-heart-rate-variability-rmssd",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "heart-rate-variability-rmssd",
        display: "Heart rate variability RMSSD",
      },
    ],
    effective: "dateTime-or-Period",
    quantity: {
      unit: { unit: "ms", system: "http://unitsofmeasure.org", code: "ms" },
      minimum: 0,
    },
  },
  "heart-rate-variability-sdnn": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-heart-rate-variability-sdnn",
    codes: [
      {
        system: "http://loinc.org",
        code: "112429-6",
        display: "Heart rate variability SDNN [Time]",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "ms", system: "http://unitsofmeasure.org", code: "ms" },
      minimum: 0,
    },
  },
  "intracellular-water-mass": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-intracellular-water-mass",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/withings/CodeSystem/withings-measurement",
        code: "intracellular-water-mass",
        display: "Intracellular water mass",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "kg", system: "http://unitsofmeasure.org", code: "kg" },
      minimum: 0,
    },
  },
  "lean-body-mass": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-lean-body-mass",
    codes: [
      {
        system: "http://loinc.org",
        code: "91557-9",
        display: "Lean body weight",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "kg", system: "http://unitsofmeasure.org", code: "kg" },
      minimum: 0,
    },
  },
  "light-sleep-duration": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-light-sleep-duration",
    codes: [
      {
        system: "http://loinc.org",
        code: "93830-8",
        display: "Light sleep duration",
      },
    ],
    effective: "Period",
    quantity: {
      unit: { unit: "min", system: "http://unitsofmeasure.org", code: "min" },
      minimum: 0,
    },
    method: {
      system:
        "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
      code: "session-total",
      display: "Session total",
    },
  },
  "muscle-mass": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-muscle-mass",
    codes: [
      {
        system: "http://loinc.org",
        code: "73964-9",
        display: "Body muscle mass Calculated",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "kg", system: "http://unitsofmeasure.org", code: "kg" },
      minimum: 0,
    },
  },
  "oura-cardiovascular-age": {
    profile:
      "https://grovealliance.org/fhir/oura/StructureDefinition/oura-cardiovascular-age",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/oura/CodeSystem/oura-measurement",
        code: "oura-cardiovascular-age",
        display: "Oura cardiovascular age",
      },
    ],
    effective: "Period",
    quantity: {
      unit: { unit: "years", system: "http://unitsofmeasure.org", code: "a" },
      minimum: 18,
      maximum: 100,
    },
  },
  "oura-readiness-score": {
    profile:
      "https://grovealliance.org/fhir/oura/StructureDefinition/oura-readiness-score",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/oura/CodeSystem/oura-measurement",
        code: "oura-readiness-score",
        display: "Oura readiness score",
      },
    ],
    effective: "Period",
    quantity: {
      unit: {
        unit: "score",
        system: "http://unitsofmeasure.org",
        code: "{score}",
      },
    },
  },
  "oxygen-saturation": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-oxygen-saturation",
    codes: [{ system: "http://loinc.org", code: "2708-6" }],
    category: {
      system: "http://terminology.hl7.org/CodeSystem/observation-category",
      code: "vital-signs",
      display: "Vital Signs",
    },
    effective: "dateTime",
    quantity: {
      unit: { unit: "%", system: "http://unitsofmeasure.org", code: "%" },
      minimum: 0,
      maximum: 100,
    },
  },
  "oxygen-saturation-daily-average": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-oxygen-saturation-daily-average",
    codes: [
      {
        system: "http://loinc.org",
        code: "103209-3",
        display: "Mean oxygen saturation",
      },
    ],
    effective: "Period",
    quantity: {
      unit: { unit: "%", system: "http://unitsofmeasure.org", code: "%" },
      minimum: 0,
      maximum: 100,
    },
    method: {
      system:
        "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
      code: "daily-mean",
      display: "Daily mean",
    },
  },
  "pr-interval": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-pr-interval",
    codes: [
      { system: "http://loinc.org", code: "8625-6", display: "P-R Interval" },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "ms", system: "http://unitsofmeasure.org", code: "ms" },
      minimum: 0,
    },
  },
  "qrs-duration": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-qrs-duration",
    codes: [
      { system: "http://loinc.org", code: "8633-0", display: "QRS duration" },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "ms", system: "http://unitsofmeasure.org", code: "ms" },
      minimum: 0,
    },
  },
  "qt-interval": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-qt-interval",
    codes: [
      { system: "http://loinc.org", code: "8634-8", display: "Q-T interval" },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "ms", system: "http://unitsofmeasure.org", code: "ms" },
      minimum: 0,
    },
  },
  "rem-sleep-duration": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-rem-sleep-duration",
    codes: [
      {
        system: "http://loinc.org",
        code: "93829-0",
        display: "REM sleep duration",
      },
    ],
    effective: "Period",
    quantity: {
      unit: { unit: "min", system: "http://unitsofmeasure.org", code: "min" },
      minimum: 0,
    },
    method: {
      system:
        "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
      code: "session-total",
      display: "Session total",
    },
  },
  "respiratory-rate-average": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-respiratory-rate-average",
    codes: [
      {
        system: "http://loinc.org",
        code: "103217-6",
        display: "Mean respiratory rate",
      },
    ],
    effective: "Period",
    quantity: {
      unit: {
        unit: "breaths/minute",
        system: "http://unitsofmeasure.org",
        code: "/min",
      },
      minimum: 0,
    },
  },
  "resting-heart-rate-daily-average": {
    profile:
      "https://grovealliance.org/fhir/google-health/StructureDefinition/google-health-daily-resting-heart-rate",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/google-health/CodeSystem/google-health-measurement",
        code: "resting-heart-rate-daily-average",
        display: "Resting heart rate daily average",
      },
    ],
    effective: "Period",
    quantity: {
      unit: {
        unit: "beats/minute",
        system: "http://unitsofmeasure.org",
        code: "/min",
      },
      minimum: 0,
    },
    method: {
      system:
        "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
      code: "daily-mean",
      display: "Daily mean",
    },
  },
  "skin-temperature": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-skin-temperature",
    codes: [
      {
        system: "http://loinc.org",
        code: "61008-9",
        display: "Body surface temperature",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "Cel", system: "http://unitsofmeasure.org", code: "Cel" },
      minimum: -273.15,
    },
  },
  "sleep-awake-duration": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-sleep-awake-duration",
    codes: [
      {
        system: "http://loinc.org",
        code: "93828-2",
        display: "Nighttime awakening duration",
      },
    ],
    effective: "Period",
    quantity: {
      unit: { unit: "min", system: "http://unitsofmeasure.org", code: "min" },
      minimum: 0,
    },
    method: {
      system:
        "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
      code: "session-total",
      display: "Session total",
    },
  },
  "sleep-duration": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-sleep-duration",
    codes: [{ system: "http://loinc.org", code: "93832-4" }],
    effective: "Period",
    quantity: {
      unit: { unit: "h", system: "http://unitsofmeasure.org", code: "h" },
      minimum: 0,
    },
  },
  "sleep-heart-rate": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-sleep-heart-rate",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "sleep-heart-rate",
        display: "Sleep heart rate",
      },
    ],
    effective: "Period",
    quantity: {
      unit: {
        unit: "beats/minute",
        system: "http://unitsofmeasure.org",
        code: "/min",
      },
      minimum: 0,
    },
  },
  "step-count": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-step-count",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "step-count-total",
        display: "Step count total",
      },
    ],
    effective: "Period",
    quantity: {
      unit: {
        unit: "steps",
        system: "http://unitsofmeasure.org",
        code: "{steps}",
      },
      minimum: 0,
    },
  },
  "vo2-max": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-vo2-max",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "vo2-max",
        display: "VO2 max",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: {
        unit: "mL/kg/min",
        system: "http://unitsofmeasure.org",
        code: "mL/kg/min",
      },
      minimum: 0,
    },
  },
  "withings-ecg-classification": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-ecg-classification",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/withings/CodeSystem/withings-measurement",
        code: "withings-ecg-classification",
        display: "Withings ECG classification",
      },
    ],
    effective: "dateTime",
    method: {
      system:
        "https://grovealliance.org/fhir/withings/CodeSystem/withings-algorithm",
      code: "ecg-atrial-fibrillation",
      display: "Withings ECG atrial fibrillation algorithm",
    },
    result: {
      system:
        "https://grovealliance.org/fhir/withings/CodeSystem/withings-ecg-classification",
      codes: [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "11",
        "12",
        "13",
      ],
    },
  },
  "withings-nerve-health-score": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-nerve-health-score",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/withings/CodeSystem/withings-measurement",
        code: "withings-nerve-health-score",
        display: "Withings nerve health score",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: {
        unit: "score",
        system: "http://unitsofmeasure.org",
        code: "{score}",
      },
    },
  },
  "withings-pulse-wave-velocity": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-pulse-wave-velocity",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/withings/CodeSystem/withings-measurement",
        code: "withings-pulse-wave-velocity",
        display: "Withings pulse wave velocity",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "m/s", system: "http://unitsofmeasure.org", code: "m/s" },
      minimum: 0,
    },
  },
  "withings-vascular-age": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-vascular-age",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/withings/CodeSystem/withings-measurement",
        code: "withings-vascular-age",
        display: "Withings vascular age",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "years", system: "http://unitsofmeasure.org", code: "a" },
      minimum: 0,
    },
  },
  "withings-visceral-fat-index": {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-visceral-fat-index",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/withings/CodeSystem/withings-measurement",
        code: "withings-visceral-fat-index",
        display: "Withings visceral fat index",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: {
        unit: "score",
        system: "http://unitsofmeasure.org",
        code: "{score}",
      },
    },
  },
  workout: {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-workout",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "workout",
        display: "Workout session",
      },
    ],
    effective: "Period",
    result: {
      system:
        "https://grovealliance.org/fhir/mobile/CodeSystem/grove-workout-activity",
      codes: [
        "running",
        "walking",
        "cycling",
        "hiking",
        "swimming",
        "strength-training",
        "high-intensity-interval-training",
        "yoga",
        "pilates",
        "rowing",
        "elliptical",
        "stair-climbing",
        "dancing",
        "tennis",
        "table-tennis",
        "badminton",
        "squash",
        "basketball",
        "soccer",
        "american-football",
        "baseball",
        "volleyball",
        "golf",
        "boxing",
        "martial-arts",
        "skiing",
        "snowboarding",
        "other",
      ],
    },
  },
};

/** The source rows of each provider, from the Grove FHIR catalogs. */
export const sources: ProviderSources = {
  "google-health-api": {
    profile:
      "https://grovealliance.org/fhir/google-health/StructureDefinition/google-health-observation",
    tokens: {
      steps: [{ path: "steps.count", measurement: "step-count" }],
      distance: [{ path: "distance.millimeters", measurement: "distance" }],
      "active-energy-burned": [
        { path: "activeEnergyBurned.kcal", measurement: "active-energy" },
      ],
      weight: [{ path: "weight.weightGrams", measurement: "body-weight" }],
      "body-fat": [
        { path: "bodyFat.percentage", measurement: "body-fat-percentage" },
      ],
      height: [
        { path: "height.heightMillimeters", measurement: "body-height" },
      ],
      "vo2-max": [{ path: "vo2Max.vo2Max", measurement: "vo2-max" }],
      "daily-oxygen-saturation": [
        {
          path: "dailyOxygenSaturation.averagePercentage",
          measurement: "oxygen-saturation-daily-average",
        },
      ],
      "heart-rate-variability": [
        {
          path: "heartRateVariability.rootMeanSquareOfSuccessiveDifferencesMilliseconds",
          measurement: "heart-rate-variability-rmssd",
        },
        {
          path: "heartRateVariability.standardDeviationMilliseconds",
          measurement: "heart-rate-variability-sdnn",
        },
      ],
      "daily-resting-heart-rate": [
        {
          path: "dailyRestingHeartRate.beatsPerMinute",
          measurement: "resting-heart-rate-daily-average",
        },
      ],
      "daily-respiratory-rate": [
        {
          path: "dailyRespiratoryRate.breathsPerMinute",
          measurement: "respiratory-rate-average",
          method: {
            system:
              "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
            code: "daily-mean",
          },
        },
      ],
      "blood-glucose": [
        {
          path: "bloodGlucose.bloodGlucoseMilligramsPerDeciliter",
          measurement: "blood-glucose-unspecified-specimen",
        },
      ],
      "core-body-temperature": [
        {
          path: "coreBodyTemperature.temperatureCelsius",
          measurement: "body-temperature",
        },
      ],
      floors: [{ path: "floors.count", measurement: "flights-climbed" }],
      "basal-energy-burned": [
        { path: "basalEnergyBurned.kcal", measurement: "basal-energy" },
      ],
      sleep: [
        { path: "sleep.summary.minutesAsleep", measurement: "sleep-duration" },
        {
          path: "sleep.summary.stagesSummary[type=DEEP].minutes",
          measurement: "deep-sleep-duration",
        },
        {
          path: "sleep.summary.stagesSummary[type=REM].minutes",
          measurement: "rem-sleep-duration",
        },
        {
          path: "sleep.summary.stagesSummary[type=LIGHT].minutes",
          measurement: "light-sleep-duration",
        },
        {
          path: "sleep.summary.stagesSummary[type=AWAKE].minutes",
          measurement: "sleep-awake-duration",
        },
      ],
      exercise: [
        {
          path: "exercise.interval",
          measurement: "workout",
          activity: {
            path: "exercise.exerciseType",
            system:
              "https://grovealliance.org/fhir/google-health/CodeSystem/google-health-exercise-type",
            types: {
              ACTIVITY: "other",
              AEROBATICS: "other",
              AEROBIC_WORKOUT: "other",
              AFROBEATS: "dancing",
              AIKIDO: "martial-arts",
              AQUATHLON: "other",
              AQUA_CYCLING: "other",
              ARCHERY: "other",
              ASSAULT_BIKE: "cycling",
              ATV_RIDING: "other",
              AXE_THROWING: "other",
              BABY_CARRYING: "other",
              BACHATA: "dancing",
              BACKCOUNTRY_SKIING: "skiing",
              BACKPACKING: "hiking",
              BADMINTON: "badminton",
              BALLET: "dancing",
              BALLROOM_DANCE: "dancing",
              BARRE3: "other",
              BARRE_CLASS: "other",
              BARRYS: "other",
              BASEBALL: "baseball",
              BASKETBALL: "basketball",
              BATTLE_ROPES: "other",
              BELLY_DANCE: "dancing",
              BHANGRA: "dancing",
              BIATHLON: "other",
              BIKEPACKING: "cycling",
              BIKING: "cycling",
              BILLIARDS: "other",
              BLIND_FOOTBALL: "soccer",
              BMX: "cycling",
              BOBSLEIGH: "other",
              BOCCE_BALL: "other",
              BODYBOARDING: "other",
              BODY_FIT_TRAINING: "other",
              BODY_WEIGHT: "strength-training",
              BOLLYWOOD_DANCE: "dancing",
              BOLLYX: "dancing",
              BOOTCAMP: "other",
              BOULDERING: "other",
              BOULES: "other",
              BOWLING: "other",
              BOXING: "boxing",
              BREAKDANCING: "dancing",
              CALISTHENICS: "strength-training",
              CAMOGIE: "other",
              CANICROSS: "running",
              CANOEING: "other",
              CANOE_POLO: "other",
              CANYONING: "other",
              CAPOEIRA: "martial-arts",
              CARDIO_KICKBOXING: "other",
              CARDIO_SCULPT: "other",
              CARDIO_WORKOUT: "other",
              CARPENTRY: "other",
              CATCH_WRESTLING: "martial-arts",
              CAVING: "other",
              CHEERLEADING: "other",
              CHILDCARE: "other",
              CIRCUIT_TRAINING: "other",
              CLEANING: "other",
              CLIMBING: "other",
              CLOGGING: "dancing",
              CLUB_PILATES: "pilates",
              COLD_PLUNGE: "other",
              CONTEMPORARY_DANCE: "dancing",
              CONTRAST_THERAPY: "other",
              COOKING: "other",
              COREPOWER_YOGA: "yoga",
              CORE_TRAINING: "strength-training",
              CORNHOLE: "other",
              COUNTRY_TWO_STEP: "dancing",
              CRICKET: "other",
              CROQUET: "other",
              CROSSFIT: "other",
              CROSS_COUNTRY_SKI: "skiing",
              CROSS_TRAINING: "other",
              CURLING: "other",
              CYCLOCROSS: "cycling",
              DANCEHALL_DANCE: "dancing",
              DANCE_CARDIO: "dancing",
              DANCING: "dancing",
              DARTS: "other",
              DEEP_WATER_SOLOING: "other",
              DISC_GOLF: "other",
              DIVING: "other",
              DODGEBALL: "other",
              DOG_WALKING: "walking",
              DOWNHILL_SKI: "skiing",
              DRAGON_BOATING: "other",
              DRIVING: "other",
              DRIVING_RANGE: "other",
              DRY_TOOLING: "other",
              DUATHLON: "other",
              ELECTRIC_BIKE: "cycling",
              ELECTRIC_SCOOTER: "other",
              ELLIPTICAL: "elliptical",
              EQUESTRIAN_SPORTS: "other",
              ESPORTS: "other",
              EXERCISE_CLASS: "other",
              F45_TRAINING: "other",
              FENCING: "other",
              FIELD_HOCKEY: "other",
              FIGURE_SKATING: "other",
              FISHING: "other",
              FITNESS_GAMING: "other",
              FLAG_FOOTBALL: "other",
              FLAMENCO: "dancing",
              FLOORBALL: "other",
              FOAM_ROLLING: "other",
              FOILING: "other",
              FOOTBALL_AMERICAN: "american-football",
              FOOTBALL_AUSTRALIAN: "other",
              FREEDIVING: "other",
              FREE_WEIGHTS: "strength-training",
              FRISBEE_PLAYING_GENERAL: "other",
              FRONTENIS: "other",
              FUNCTIONAL_STRENGTH_TRAINING: "strength-training",
              FUTSAL: "soccer",
              GAELIC_FOOTBALL: "other",
              GARDENING: "other",
              GOALBALL: "other",
              GOLF: "golf",
              GO_KARTING: "other",
              GRAVEL_BIKING: "cycling",
              GROCERY_SHOPPING: "other",
              GYMNASTICS: "other",
              HANDBALL: "other",
              HAND_CYCLING: "cycling",
              HEELS_DANCE: "dancing",
              HEMA: "other",
              HIIT: "high-intensity-interval-training",
              HIKING: "hiking",
              HIP_HOP: "dancing",
              HOCKEY: "other",
              HOEING: "other",
              HOME_IMPROVEMENT: "other",
              HORSEBACK_RIDING: "other",
              HORSESHOES: "other",
              HOUSEHOLD_CHORES: "other",
              HOUSE_DANCE: "dancing",
              HOUSE_MOVING: "other",
              HUNTING: "other",
              HURLING: "other",
              HYROX: "other",
              ICE_CLIMBING: "other",
              ICE_SKATING: "other",
              INCLINE_RUN: "running",
              INCLINE_WALK: "walking",
              INDOOR_CLIMBING: "other",
              INTERVAL_WORKOUT: "other",
              ISOMETRIC_TRAINING: "strength-training",
              JAZZ_DANCE: "dancing",
              JET_SKIING: "other",
              JIU_JITSU: "martial-arts",
              JUDO: "martial-arts",
              JUMPING_ROPE: "other",
              KABADDI: "other",
              KARATE: "martial-arts",
              KAYAKING: "other",
              KENDO: "martial-arts",
              KICKBOXING: "martial-arts",
              KITESURFING: "other",
              KIZOMBA: "dancing",
              KNEEBOARDING: "other",
              KRAV_MAGA: "martial-arts",
              KRUMPING: "dancing",
              KUNG_FU: "martial-arts",
              KYUDO: "other",
              LACROSSE: "other",
              LATIN_BALLROOM: "dancing",
              LAUNDRY: "other",
              LAWN_BOWLING: "other",
              LES_MILLS_BODY_COMBAT: "other",
              LES_MILLS_THE_TRIP: "other",
              LETHWEI: "martial-arts",
              LINE_DANCING: "dancing",
              LUGE: "other",
              LYRICAL_DANCE: "dancing",
              MARTIAL_ARTS: "martial-arts",
              MAT_PILATES: "pilates",
              MEDITATE: "other",
              MERENGUE: "dancing",
              MIXED_MARTIAL_ARTS: "martial-arts",
              MOBILITY_TRAINING: "other",
              MODERN_DANCE: "dancing",
              MOTOCROSS: "other",
              MOTORCYCLE: "other",
              MOUNTAINEERING: "other",
              MOUNTAIN_BIKE: "cycling",
              MOWING_LAWN: "other",
              MUAY_THAI: "martial-arts",
              MULTISPORT: "other",
              MUSICAL_PERFORMANCE: "other",
              MUSICAL_THEATRE_DANCE: "dancing",
              NETBALL: "other",
              NORDIC_WALKING: "walking",
              OBSTACLE_COURSE_RACING: "other",
              OLYMPIC_WEIGHTLIFTING: "strength-training",
              ONE_REBEL: "other",
              ORANGETHEORY: "other",
              ORIENTEERING: "other",
              OTHER: "other",
              OUTDOOR_BIKE: "cycling",
              OUTDOOR_WORKOUT: "other",
              OUTRIGGER_CANOEING: "other",
              PADDLEBOARDING: "other",
              PADEL: "other",
              PAINTING: "other",
              PARAGLIDING: "other",
              PARA_ICE_HOCKEY: "other",
              PARKOUR: "other",
              PETANQUE: "other",
              PHYSICAL_THERAPY: "other",
              PICKELBALL: "other",
              PILATES: "pilates",
              PILATES_REFORMER: "pilates",
              PLATFORM_TENNIS: "other",
              PLYOMETRICS: "other",
              POLE_FITNESS: "other",
              POLO: "other",
              POPPING_AND_LOCKING: "dancing",
              POWERLIFTING: "strength-training",
              POWER_WALKING: "walking",
              PRANAYAMA: "other",
              PURE_BARRE: "other",
              PVOLVE: "other",
              RACE_CAR_DRIVING: "other",
              RACE_WALKING: "walking",
              RACING_WHEELCHAIR: "other",
              RACKETLON: "other",
              RACKET_SPORTS: "other",
              RACQUETBALL: "other",
              RESISTANCE_BANDS: "strength-training",
              ROCK_CLIMBING: "other",
              ROLLERBLADING: "other",
              ROLLER_SKATING: "other",
              ROLLER_SKIING: "other",
              ROWING: "rowing",
              ROWING_MACHINE: "rowing",
              ROW_HOUSE: "rowing",
              RUCKING: "walking",
              RUGBY: "other",
              RUMBLE_BOXING: "boxing",
              RUNNING: "running",
              SAILING: "other",
              SALSA: "dancing",
              SAMBO: "martial-arts",
              SANDBAG_TRAINING: "strength-training",
              SAUNA: "other",
              SAVATE: "martial-arts",
              SCOOTERING: "other",
              SCUBA_DIVING: "other",
              SEPAK_TAKRAW: "other",
              SHOOTING: "other",
              SHOVELING: "other",
              SHOWERING: "other",
              SHUFFLE_DANCE: "dancing",
              SKATEBOARDING: "other",
              SKATING: "other",
              SKELETON: "other",
              SKIING: "skiing",
              SKIJORING: "other",
              SKIMBOARDING: "other",
              SKI_ERG: "other",
              SKYDIVING: "other",
              SKYRUNNING: "running",
              SLACKLINING: "other",
              SLEDDING: "other",
              SLED_PUSH: "other",
              SNORKELING: "other",
              SNOWBOARDING: "snowboarding",
              SNOWMOBILING: "other",
              SNOWSHOEING: "other",
              SNOW_SPORT: "other",
              SOCCER: "soccer",
              SOFTBALL: "other",
              SOLIDCORE: "other",
              SOMATIC_MOVEMENT: "other",
              SOULCYCLE: "cycling",
              SPEARFISHING: "other",
              SPEED_SKATING: "other",
              SPIKEBALL: "other",
              SPINNING: "cycling",
              SPLITBOARDING: "snowboarding",
              SPORT: "other",
              SQUASH: "squash",
              STAIRCLIMBER: "stair-climbing",
              STATIONARY_BIKE: "cycling",
              STEAM_ROOM: "other",
              STEP_AEROBICS: "other",
              STEP_TRAINING: "other",
              STRENGTH_TRAINING: "strength-training",
              STRETCHING: "other",
              STROLLER_FITNESS: "other",
              STROLLER_RUN: "running",
              STROLLER_WALK: "walking",
              SUMO_WRESTLING: "martial-arts",
              SURFING: "other",
              SURFSKI: "other",
              SWIMMING: "swimming",
              SWIMMING_OPEN_WATER: "swimming",
              SWIMMING_POOL: "swimming",
              SWIM_RUN: "other",
              SWING_DANCE: "dancing",
              SYNCHRONIZED_SWIMMING: "other",
              TABATA_WORKOUT: "high-intensity-interval-training",
              TABLE_TENNIS: "table-tennis",
              TAEKWONDO: "martial-arts",
              TAI_CHI: "martial-arts",
              TANGO: "dancing",
              TAP_DANCE: "dancing",
              TCHOUKBALL: "other",
              TECHNICAL_DIVING: "other",
              TENNIS: "tennis",
              TITLE_BOXING_CLUB: "boxing",
              TRACK_AND_FIELD: "other",
              TRACK_CYCLING: "cycling",
              TRACK_RUN: "running",
              TRAIL_RUN: "running",
              TRAIN_TRAVEL: "other",
              TRAMPOLINE: "other",
              TREADMILL: "other",
              TREADMILL_WALK: "walking",
              TRIATHLON: "other",
              TRX: "strength-training",
              ULTIMATE_FRISBEE: "other",
              ULTRA_RUNNING: "running",
              UNICYCLING: "other",
              VIA_FERRATA: "other",
              VOGUING: "dancing",
              VOLLEYBALL: "volleyball",
              VOLLEYBALL_BEACH: "volleyball",
              VR_FITNESS: "other",
              WAKEBOARDING: "other",
              WAKESURFING: "other",
              WALKING: "walking",
              WALK_WITH_WEIGHTS: "walking",
              WATER_AEROBICS: "other",
              WATER_JOGGING: "other",
              WATER_POLO: "other",
              WATER_SKIING: "other",
              WATER_SPORT: "other",
              WATER_TUBING: "other",
              WATER_VOLLEYBALL: "other",
              WEEDING: "other",
              WEIGHTLIFTING: "strength-training",
              WEIGHTS: "strength-training",
              WEIGHT_MACHINES: "strength-training",
              WHEELCHAIR: "other",
              WHEELCHAIR_BASKETBALL: "basketball",
              WHEELCHAIR_RACKET_SPORTS: "other",
              WHEELCHAIR_RUGBY: "other",
              WHEELCHAIR_TENNIS: "tennis",
              WHITEWATER_RAFTING: "other",
              WINDSURFING: "other",
              WING_CHUN: "martial-arts",
              WORKOUT: "other",
              WRESTLING: "martial-arts",
              Y7_STUDIO: "yoga",
              YARD_WORK: "other",
              YOGA: "yoga",
              YOGA_ACRO: "yoga",
              YOGA_AERIAL: "yoga",
              YOGA_ASHTANGA: "yoga",
              YOGA_BIKRAM: "yoga",
              YOGA_HATHA: "yoga",
              YOGA_KUNDALINI: "yoga",
              YOGA_POWER: "yoga",
              YOGA_RESTORATIVE: "yoga",
              YOGA_VINYASA: "yoga",
              YOGA_YIN: "yoga",
              ZUMBA: "dancing",
              EXERCISE_TYPE_UNSPECIFIED: null,
            },
          },
        },
      ],
      "heart-rate": [{ path: "payload", omission: "not-yet-implemented" }],
    },
  },
  oura: {
    profile:
      "https://grovealliance.org/fhir/oura/StructureDefinition/oura-observation",
    tokens: {
      daily_activity: [
        { path: "steps", measurement: "step-count" },
        { path: "active_calories", measurement: "active-energy" },
        { path: "equivalent_walking_distance", measurement: "distance" },
      ],
      sleep: [
        { path: "total_sleep_duration", measurement: "sleep-duration" },
        { path: "deep_sleep_duration", measurement: "deep-sleep-duration" },
        { path: "rem_sleep_duration", measurement: "rem-sleep-duration" },
        { path: "light_sleep_duration", measurement: "light-sleep-duration" },
        { path: "awake_time", measurement: "sleep-awake-duration" },
        {
          path: "lowest_heart_rate",
          measurement: "sleep-heart-rate",
          method: {
            system:
              "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
            code: "session-minimum",
          },
        },
        { path: "average_hrv", omission: "not-admitted" },
        {
          path: "average_breath",
          measurement: "respiratory-rate-average",
          method: {
            system:
              "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
            code: "session-mean",
          },
        },
      ],
      daily_spo2: [
        {
          path: "spo2_percentage.average",
          measurement: "oxygen-saturation-daily-average",
        },
      ],
      workout: [
        {
          path: "start_datetime/end_datetime",
          measurement: "workout",
          activity: { path: "activity", types: {} },
        },
      ],
      vO2_max: [{ path: "vo2_max", measurement: "vo2-max" }],
      daily_cardiovascular_age: [
        { path: "vascular_age", measurement: "oura-cardiovascular-age" },
      ],
      daily_readiness: [{ path: "score", measurement: "oura-readiness-score" }],
      heartrate: [{ path: "payload", omission: "not-yet-implemented" }],
    },
  },
  withings: {
    profile:
      "https://grovealliance.org/fhir/withings/StructureDefinition/withings-observation",
    tokens: {
      "getmeas:1": [
        { path: "measure.value*10^unit", measurement: "body-weight" },
      ],
      "getmeas:4": [
        { path: "measure.value*10^unit", measurement: "body-height" },
      ],
      "getmeas:6": [
        { path: "measure.value*10^unit", measurement: "body-fat-percentage" },
      ],
      "getmeas:9": [
        { path: "measure.value*10^unit", measurement: "blood-pressure" },
      ],
      "getmeas:10": [
        { path: "measure.value*10^unit", measurement: "blood-pressure" },
      ],
      "getmeas:11": [
        { path: "measure.value*10^unit", measurement: "heart-rate" },
      ],
      "getmeas:54": [
        { path: "measure.value*10^unit", measurement: "oxygen-saturation" },
      ],
      "getmeas:71": [
        { path: "measure.value*10^unit", measurement: "body-temperature" },
      ],
      "getmeas:123": [
        { path: "measure.value*10^unit", measurement: "vo2-max" },
      ],
      "getmeas:155": [
        { path: "measure.value*10^unit", measurement: "withings-vascular-age" },
      ],
      "getactivity:steps": [{ path: "steps", measurement: "step-count" }],
      "getactivity:distance": [{ path: "distance", measurement: "distance" }],
      "getactivity:calories": [
        { path: "calories", measurement: "active-energy" },
      ],
      "getsummary:deepsleepduration": [
        { path: "data.deepsleepduration", measurement: "deep-sleep-duration" },
      ],
      "getsummary:remsleepduration": [
        { path: "data.remsleepduration", measurement: "rem-sleep-duration" },
      ],
      "getsummary:lightsleepduration": [
        {
          path: "data.lightsleepduration",
          measurement: "light-sleep-duration",
        },
      ],
      "getsummary:wakeupduration": [
        { path: "data.wakeupduration", measurement: "sleep-awake-duration" },
      ],
      "getsummary:hr_average": [
        {
          path: "data.hr_average",
          measurement: "sleep-heart-rate",
          method: {
            system:
              "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
            code: "session-mean",
          },
        },
      ],
      "getsummary:rr_average": [
        {
          path: "data.rr_average",
          measurement: "respiratory-rate-average",
          method: {
            system:
              "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
            code: "session-mean",
          },
        },
      ],
      "getworkouts:interval": [
        {
          path: "startdate/enddate",
          measurement: "workout",
          activity: {
            path: "category",
            system:
              "https://grovealliance.org/fhir/withings/CodeSystem/withings-workout-category",
            types: {
              "1": "walking",
              "2": "running",
              "3": "hiking",
              "4": "other",
              "5": "cycling",
              "6": "cycling",
              "7": "swimming",
              "8": "other",
              "9": "other",
              "10": "other",
              "11": "other",
              "12": "tennis",
              "13": "table-tennis",
              "14": "squash",
              "15": "badminton",
              "16": "strength-training",
              "17": "other",
              "18": "elliptical",
              "19": "pilates",
              "20": "basketball",
              "21": "soccer",
              "22": "other",
              "23": "other",
              "24": "volleyball",
              "25": "other",
              "26": "other",
              "27": "golf",
              "28": "yoga",
              "29": "dancing",
              "30": "boxing",
              "31": "other",
              "32": "martial-arts",
              "33": "martial-arts",
              "34": "skiing",
              "35": "snowboarding",
              "36": "other",
              "128": null,
              "187": "rowing",
              "188": "dancing",
              "191": "baseball",
              "192": "other",
              "193": "other",
              "194": "other",
              "195": "other",
              "196": "other",
              "272": "other",
              "306": "walking",
              "307": "running",
              "308": "cycling",
              "455": "other",
              "456": "other",
              "457": "other",
              "490": "volleyball",
              "491": "stair-climbing",
              "492": "other",
              "493": "other",
              "494": "other",
              "495": "other",
              "496": "other",
              "497": "other",
              "498": "running",
              "499": "other",
              "500": "other",
              "501": "other",
              "502": "other",
              "503": "other",
              "504": "other",
              "505": "other",
              "506": "other",
              "507": "other",
              "508": "other",
              "509": "other",
              "510": "other",
              "511": "other",
              "512": "other",
              "513": "other",
              "514": "other",
              "515": "other",
              "516": "other",
              "517": "other",
              "518": "cycling",
              "519": "other",
              "520": "other",
              "521": "other",
              "522": "other",
              "523": "cycling",
              "524": "cycling",
              "525": "cycling",
              "526": "cycling",
              "527": "cycling",
              "528": "cycling",
              "529": "skiing",
              "530": "skiing",
              "531": "other",
              "532": "other",
              "534": "dancing",
              "535": "martial-arts",
              "536": "martial-arts",
              "537": "martial-arts",
              "538": "other",
              "539": "other",
              "540": "strength-training",
              "541": "other",
              "542": "walking",
              "543": "walking",
              "544": "dancing",
              "545": "other",
              "546": "other",
              "547": "cycling",
              "548": "other",
              "549": "dancing",
              "550": "high-intensity-interval-training",
              "551": "other",
              "552": "other",
              "553": "other",
              "554": "other",
              "555": "other",
              "556": "other",
              "557": "other",
              "558": "other",
              "559": "walking",
              "560": "other",
              "561": "other",
              "562": "other",
              "563": "other",
              "564": "other",
              "565": "other",
              "566": "walking",
              "567": "martial-arts",
              "568": "other",
              "569": "other",
              "570": "other",
              "571": "strength-training",
              "572": "other",
              "573": "other",
              "574": "other",
              "575": "other",
              "576": "other",
              "577": "martial-arts",
              "578": "other",
              "579": "other",
              "580": "other",
              "581": "martial-arts",
              "582": "martial-arts",
              "583": "other",
              "584": "other",
              "585": "soccer",
              "586": "other",
              "587": "other",
              "588": "other",
              "589": "other",
              "590": "other",
              "591": "other",
              "592": "other",
              "593": "other",
              "594": "walking",
              "595": "rowing",
              "596": "strength-training",
              "597": "other",
            },
          },
        },
      ],
      activityIntraday: [
        { path: "steps", omission: "not-yet-implemented" },
        { path: "calories", omission: "not-yet-implemented" },
        { path: "distance", omission: "not-yet-implemented" },
        { path: "elevation", omission: "not-yet-implemented" },
        { path: "heart_rate", omission: "not-yet-implemented" },
        { path: "spo2_auto", omission: "not-yet-implemented" },
      ],
      sleepIntraday: [
        { path: "hr", omission: "not-yet-implemented" },
        { path: "rr", omission: "not-yet-implemented" },
        { path: "snoring", omission: "not-yet-implemented" },
        { path: "sdnn_1", omission: "not-yet-implemented" },
        { path: "rmssd", omission: "not-yet-implemented" },
      ],
      "getmeas:5": [
        { path: "measure.value*10^unit", measurement: "lean-body-mass" },
      ],
      "getmeas:8": [
        { path: "measure.value*10^unit", measurement: "body-fat-mass" },
      ],
      "getmeas:73": [
        { path: "measure.value*10^unit", measurement: "skin-temperature" },
      ],
      "getmeas:76": [
        { path: "measure.value*10^unit", measurement: "muscle-mass" },
      ],
      "getmeas:77": [
        { path: "measure.value*10^unit", measurement: "body-water-mass" },
      ],
      "getmeas:88": [
        { path: "measure.value*10^unit", measurement: "bone-mass" },
      ],
      "getmeas:91": [
        {
          path: "measure.value*10^unit",
          measurement: "withings-pulse-wave-velocity",
        },
      ],
      "getmeas:130": [
        { path: "measure.value", measurement: "withings-ecg-classification" },
      ],
      "getmeas:135": [
        { path: "measure.value*10^unit", measurement: "qrs-duration" },
      ],
      "getmeas:136": [
        { path: "measure.value*10^unit", measurement: "pr-interval" },
      ],
      "getmeas:137": [
        { path: "measure.value*10^unit", measurement: "qt-interval" },
      ],
      "getmeas:138": [
        { path: "measure.value*10^unit", measurement: "corrected-qt-interval" },
      ],
      "getmeas:139": [{ path: "measure.value", omission: "not-admitted" }],
      "getmeas:167": [
        {
          path: "measure.value*10^unit",
          measurement: "withings-nerve-health-score",
        },
      ],
      "getmeas:168": [
        {
          path: "measure.value*10^unit",
          measurement: "extracellular-water-mass",
        },
      ],
      "getmeas:169": [
        {
          path: "measure.value*10^unit",
          measurement: "intracellular-water-mass",
        },
      ],
      "getmeas:170": [
        {
          path: "measure.value*10^unit",
          measurement: "withings-visceral-fat-index",
        },
      ],
      "getmeas:174": [
        {
          path: "measure.value*10^unit",
          omission: "not-admitted",
          diagnostic: "mobile-input.intentionally-unsupported-source-type",
        },
      ],
      "getmeas:175": [
        {
          path: "measure.value*10^unit",
          omission: "not-admitted",
          diagnostic: "mobile-input.intentionally-unsupported-source-type",
        },
      ],
      "getmeas:196": [
        { path: "measure.value*10^unit", omission: "not-admitted" },
      ],
      "getmeas:229": [
        { path: "measure.value*10^unit", omission: "not-admitted" },
      ],
      "getmeas:9+10": [
        {
          path: "measure-group",
          measurement: "blood-pressure",
          role: "blood-pressure-panel",
        },
      ],
    },
  },
};
