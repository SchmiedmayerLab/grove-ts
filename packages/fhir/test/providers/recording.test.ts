//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import { convertRecording, type Recording } from "../../src/exchange/index.js";
import { account, producer, recordedAt } from "./support.js";

const bytes = (text: string) => new TextEncoder().encode(text);
const recording: Recording = {
  source: "withings/activityIntraday",
  importKey: "native-one",
  title: "Provider fixture",
  bytes: bytes('{"samples": [{"value": 71.00}]}\n'),
  path: "recordings/native.json",
  admission: "caller-authorized-opaque-payload",
};
const context = async () => ({
  producer: await producer,
  scope: account,
  recordedAt,
});

test("references the exact bytes by checksum and size", async () => {
  const period = {
    start: "2026-11-01T08:00:00.120+02:00",
    end: "2026-11-01T09:00:00+02:00",
  };
  const { record, sourceToken } = await convertRecording(
    { ...recording, period },
    await context(),
  );
  expect(sourceToken).toBe("activityIntraday");
  const document = record?.bundle.entry?.[0]?.resource as R4.DocumentReference;
  expect(document).toMatchObject({
    context: { period },
    content: [
      {
        attachment: {
          size: 32,
          // printf '{"samples": [{"value": 71.00}]}\n' | openssl sha1 -binary | base64
          hash: "SwmADo0XXy/ZA9nHF7gfOgBR9FU=",
          url: "recordings/native.json",
        },
      },
    ],
  });
  expect(
    document.identifier?.map(({ type }) => type?.coding?.[0]?.code),
  ).toEqual(["source-record", "source-output", "source-artifact"]);
});

test.each<[string, object]>([
  ["source", { source: "oura/sleep" }],
  ["admission", { admission: undefined }],
  ["importKey", { importKey: " " }],
  ["title", { title: "" }],
  ["path", { path: "../recording.json" }],
  ["path", { path: "/recording.json" }],
  ["path", { path: "a//recording.json" }],
  ["path", { path: "https://example.org/recording.json" }],
  ["bytes", { bytes: bytes("[1,") }],
  ["bytes", { bytes: bytes("123") }],
  ["bytes", { bytes: bytes("﻿{}") }],
  ["bytes", { bytes: Uint8Array.of(0x22, 0xff, 0x22) }],
  [
    "period",
    { period: { start: "2026-11-01T08:00:00Z", end: "2026-11-01T08:00:00Z" } },
  ],
])("refuses a faulty %s", async (path, change) => {
  await expect(
    convertRecording({ ...recording, ...change }, await context()),
  ).rejects.toMatchObject({ code: "invalid-payload", path });
});
