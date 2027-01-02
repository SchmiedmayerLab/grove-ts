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
  type BusinessIdentifier,
  type IdentityOptions,
  type Mint,
} from "./identity.js";
import { protocol } from "./protocol.generated.js";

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

export interface ProducerOptions {
  readonly identity: IdentityOptions;
  /** The deployment's pseudonym of the participant. */
  readonly subject: BusinessIdentifier;
  readonly application: ApplicationOptions;
  readonly host?: HostOptions;
}

type Entry = Awaited<ReturnType<typeof keyedEntry>>;

/** Keys the members of a producer that only this package reads. */
export const SHARED: unique symbol = Symbol("shared");

/** What every record of one participant and one application shares. */
export interface Producer {
  readonly [SHARED]: {
    readonly mint: Mint;
    readonly subject: R4.Reference;
    readonly applicationUrl: string;
    /** The Device entries, in Bundle order. */
    readonly entries: readonly Entry[];
  };
}

/** The options, once the required and every present member is text. */
const requireMembers = <Options extends object>(
  path: string,
  options: Options,
  required: ReadonlyArray<keyof Options & string>,
): Options => {
  const present = Object.entries(options).filter(
    ([, value]) => value !== undefined,
  );
  for (const [name, value] of [
    ...required.map((member) => [member, options[member]] as const),
    ...present,
  ]) {
    requireText("invalid-configuration", `${path}.${name}`, value);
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
        // The guide requires the MDC edition before the snapshot identifier is computed.
        coding: [{ ...protocol.applicationVersionCoding }],
      },
      value: application.version,
    },
    ...version("build", "Build", application.build),
  ],
  ...(hostUrl !== undefined && { parent: { reference: hostUrl } }),
});

/** Prepares a producer under any key; `createProducer` refuses the published one. */
export const producerWith = async (
  mint: Mint,
  options: Omit<ProducerOptions, "identity">,
): Promise<Producer> => {
  const subject = requireIdentifier("subject", options.subject);

  /** The entry of a Device, which must be final but for its own key. */
  const snapshot = async (role: string, device: R4.Device): Promise<Entry> => {
    const key = await mint("device-snapshot", [
      subject.system,
      subject.value,
      role,
      await contentDigest(device),
    ]);
    return keyedEntry(key, { ...device, identifier: [key] });
  };

  const { host: hostOptions } = options;
  const host =
    hostOptions &&
    (await snapshot(
      "host",
      hostDevice(
        requireMembers("host", hostOptions, ["operatingSystemVersion"]),
      ),
    ));
  const application = await snapshot(
    "application",
    applicationDevice(
      requireMembers("application", options.application, ["name", "version"]),
      host?.fullUrl,
    ),
  );
  return {
    [SHARED]: {
      mint,
      subject: { identifier: subject, type: "Patient" },
      applicationUrl: application.fullUrl,
      entries: [...(host ? [host] : []), application],
    },
  };
};

/**
 * Prepares the producer of one participant's records for one destination.
 *
 * Its key and pseudonym link every record it produces, so another destination needs its own. The
 * configuration is checked once, so a fault is reported here rather than in a conversion.
 */
export const createProducer = async (
  options: ProducerOptions,
): Promise<Producer> => {
  for (const name of ["identity", "subject", "application"] as const) {
    if (!(options[name] instanceof Object)) {
      throw new ConversionError("invalid-configuration", name, "is required.");
    }
  }
  return producerWith(await createMint(options.identity), options);
};
