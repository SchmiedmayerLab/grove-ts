//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import { ConversionError, requireText } from "./error.js";
import {
  contentDigest,
  createMint,
  keyedEntry,
  MOBILE,
  requireIdentifier,
  requireUri,
  type BusinessIdentifier,
  type IdentityOptions,
  type Mint,
} from "./identity.js";

/** The application that converts the records. */
export interface ApplicationOptions {
  readonly name: string;
  readonly version: string;
  readonly build?: string;
}

/** The machine the application runs on. */
export interface HostOptions {
  readonly operatingSystemVersion: string;
  readonly operatingSystemName?: string;
  readonly operatingSystemBuild?: string;
  readonly name?: string;
  readonly model?: string;
  readonly manufacturer?: string;
  /** The hardware product type, such as `arm64` or `iPhone17,1`. */
  readonly productType?: string;
}

/** A study the participant is enrolled in, under one protocol revision. */
export interface StudyEnrollment {
  readonly study: BusinessIdentifier;
  readonly protocolUrl: string;
  readonly protocolVersion: string;
  readonly enrollment: BusinessIdentifier;
}

export interface ProducerOptions {
  readonly identity: IdentityOptions;
  /** The deployment's pseudonym of the participant. */
  readonly subject: BusinessIdentifier;
  readonly application: ApplicationOptions;
  readonly host?: HostOptions;
  /** The participant's known enrollments, each study once. */
  readonly studies?: readonly StudyEnrollment[];
}

type Entry = Awaited<ReturnType<typeof keyedEntry>>;

/** What every record of one participant and one application shares. */
export interface Producer {
  /** @internal */
  readonly mint: Mint;
  /** @internal */
  readonly subject: R4.Reference;
  /** @internal */
  readonly applicationUrl: string;
  /** @internal */
  readonly studyUrls: readonly string[];
  /** The study context and Device entries, in Bundle order. @internal */
  readonly entries: readonly Entry[];
}

const required = (path: string, value: string): string =>
  requireText("invalid-configuration", path, value);

/** The options with every present member checked as text. */
const checked = <Options extends object>(
  path: string,
  options: Options,
): Options => {
  for (const [name, value] of Object.entries(options)) {
    if (value !== undefined) required(`${path}.${name}`, String(value));
  }
  return options;
};

const version = (
  code: "build" | "os-build" | "os-name" | "os-version",
  display: string,
  value: string | undefined,
): R4.DeviceVersion[] =>
  value === undefined
    ? []
    : [
        {
          type: {
            coding: [
              {
                code,
                display,
                system: `${MOBILE}/CodeSystem/grove-application-version-type`,
              },
            ],
          },
          value,
        },
      ];

const hostDevice = (host: HostOptions): R4.Device => {
  const names: R4.DeviceDeviceName[] = [];
  if (host.name !== undefined) {
    names.push({ name: host.name, type: "user-friendly-name" });
  }
  if (host.model !== undefined) {
    names.push({ name: host.model, type: "model-name" });
  }
  return {
    resourceType: "Device",
    meta: { profile: [`${MOBILE}/StructureDefinition/grove-host-device`] },
    status: "active",
    ...(names.length > 0 && { deviceName: names }),
    ...(host.manufacturer !== undefined && { manufacturer: host.manufacturer }),
    ...(host.productType !== undefined && { modelNumber: host.productType }),
    version: [
      ...version(
        "os-version",
        "Operating system version",
        host.operatingSystemVersion,
      ),
      ...version("os-name", "Operating system name", host.operatingSystemName),
      ...version(
        "os-build",
        "Operating system build",
        host.operatingSystemBuild,
      ),
    ],
  };
};

const applicationDevice = (
  application: ApplicationOptions,
  hostUrl: string | undefined,
): R4.Device => ({
  resourceType: "Device",
  meta: { profile: [`${MOBILE}/StructureDefinition/grove-application-device`] },
  status: "active",
  deviceName: [{ name: application.name, type: "user-friendly-name" }],
  version: [
    {
      type: {
        coding: [
          {
            code: "531975",
            display: "MDC_ID_PROD_SPEC_SW",
            system: "urn:iso:std:iso:11073:10101",
          },
        ],
      },
      value: application.version,
    },
    ...version("build", "Build", application.build),
  ],
  ...(hostUrl !== undefined && { parent: { reference: hostUrl } }),
});

/**
 * Prepares the producer of one participant's records.
 *
 * It checks the configuration once, so a fault is reported here rather than in a conversion.
 */
export const createProducer = async (
  options: ProducerOptions,
): Promise<Producer> => {
  const mint = await createMint(options.identity);
  const subject = requireIdentifier("subject", options.subject);
  const subjectReference: R4.Reference = {
    identifier: subject,
    type: "Patient",
  };

  /** The entry of a shared node, which must be final but for its own key. */
  const snapshot = async (
    kind: "context-snapshot" | "device-snapshot",
    role: string,
    node: R4.Device | R4.PlanDefinition | R4.ResearchStudy | R4.ResearchSubject,
  ): Promise<Entry> => {
    const key = await mint(kind, [
      subject.system,
      subject.value,
      role,
      await contentDigest(node),
    ]);
    return keyedEntry(key, {
      ...node,
      identifier: [...(node.identifier ?? []), key],
    });
  };

  const studyEntries = async (
    enrollment: StudyEnrollment,
    path: string,
  ): Promise<readonly [study: Entry, plan: Entry, subject: Entry]> => {
    const plan = await snapshot("context-snapshot", "plan-definition", {
      resourceType: "PlanDefinition",
      status: "active",
      url: requireUri(`${path}.protocolUrl`, enrollment.protocolUrl),
      version: required(`${path}.protocolVersion`, enrollment.protocolVersion),
    });
    const study = await snapshot("context-snapshot", "research-study", {
      resourceType: "ResearchStudy",
      identifier: [requireIdentifier(`${path}.study`, enrollment.study)],
      protocol: [{ reference: plan.fullUrl }],
      status: "active",
    });
    const researchSubject = await snapshot(
      "context-snapshot",
      "research-subject",
      {
        resourceType: "ResearchSubject",
        identifier: [
          requireIdentifier(`${path}.enrollment`, enrollment.enrollment),
        ],
        individual: subjectReference,
        status: "on-study",
        study: { reference: study.fullUrl },
      },
    );
    return [study, plan, researchSubject];
  };

  const studies = await Promise.all(
    (options.studies ?? []).map((enrollment, index) =>
      studyEntries(enrollment, `studies[${index}]`),
    ),
  );
  const studyIdentifiers = (options.studies ?? []).map(({ study }) =>
    JSON.stringify([study.system, study.value]),
  );
  if (new Set(studyIdentifiers).size < studyIdentifiers.length) {
    throw new ConversionError(
      "invalid-configuration",
      "studies",
      "must name each study once.",
    );
  }
  const host =
    options.host &&
    (await snapshot(
      "device-snapshot",
      "host",
      hostDevice(checked("host", options.host)),
    ));
  const application = await snapshot(
    "device-snapshot",
    "application",
    applicationDevice(
      checked("application", options.application),
      host?.fullUrl,
    ),
  );
  // Studies under one protocol revision share its PlanDefinition, which is stated once.
  const entries = new Map(
    [...studies.flat(), ...(host ? [host] : []), application].map((entry) => [
      entry.fullUrl,
      entry,
    ]),
  );
  return {
    mint,
    subject: subjectReference,
    applicationUrl: application.fullUrl,
    studyUrls: studies.map(([study]) => study.fullUrl),
    entries: [...entries.values()],
  };
};
