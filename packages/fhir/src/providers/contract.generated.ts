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

/** The measurements the connected providers report, from the Grove FHIR 0.10.0 release. */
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
    },
    method: { code: "session-total", display: "Session total" },
  },
  distance: {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-distance",
    codes: [{ system: "http://loinc.org", code: "103208-5" }],
    effective: "Period",
    quantity: {
      unit: { unit: "m", system: "http://unitsofmeasure.org", code: "m" },
    },
  },
  "electrodermal-activity": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-electrodermal-activity",
    codes: [
      {
        system:
          "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
        code: "electrodermal-activity",
        display: "Electrodermal activity",
      },
    ],
    effective: "dateTime",
    quantity: {
      unit: { unit: "uS", system: "http://unitsofmeasure.org", code: "uS" },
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
      integer: true,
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
    },
    method: { code: "session-total", display: "Session total" },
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
    method: { code: "daily-mean", display: "Daily mean" },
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
    },
    method: { code: "session-total", display: "Session total" },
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
    },
    method: { code: "daily-mean", display: "Daily mean" },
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
    },
    method: { code: "session-total", display: "Session total" },
  },
  "sleep-duration": {
    profile:
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-sleep-duration",
    codes: [{ system: "http://loinc.org", code: "93832-4" }],
    effective: "Period",
    quantity: {
      unit: { unit: "h", system: "http://unitsofmeasure.org", code: "h" },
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
      integer: true,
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
};

/** The source rows of each provider, from the Grove FHIR 0.10.0 release. */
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
          method: "daily-mean",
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
        { path: "exercise.interval", omission: "not-yet-implemented" },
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
          method: "session-minimum",
        },
        { path: "average_hrv", omission: "not-admitted" },
        {
          path: "average_breath",
          measurement: "respiratory-rate-average",
          method: "session-mean",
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
          omission: "not-yet-implemented",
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
          method: "session-mean",
        },
      ],
      "getsummary:rr_average": [
        {
          path: "data.rr_average",
          measurement: "respiratory-rate-average",
          method: "session-mean",
        },
      ],
      "getworkouts:interval": [
        { path: "startdate/enddate", omission: "not-yet-implemented" },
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
        { path: "measure.value", omission: "not-yet-implemented" },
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
      "getmeas:139": [
        { path: "measure.value", omission: "not-yet-implemented" },
      ],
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
        { path: "measure.value*10^unit", omission: "not-admitted" },
      ],
      "getmeas:175": [
        { path: "measure.value*10^unit", omission: "not-admitted" },
      ],
      "getmeas:196": [
        {
          path: "measure.value*10^unit",
          measurement: "electrodermal-activity",
        },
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
