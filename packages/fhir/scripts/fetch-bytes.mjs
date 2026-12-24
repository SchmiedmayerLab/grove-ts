//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Buffer } from "node:buffer";
import { setTimeout } from "node:timers/promises";

const ATTEMPTS = 3;

const attemptFetch = async (url) => {
  try {
    const response = await globalThis.fetch(url);
    if (response.ok)
      return { bytes: Buffer.from(await response.arrayBuffer()) };
    return {
      error: new Error(`Could not fetch ${url}: ${response.status}`),
      temporary: response.status >= 500 || response.status === 429,
    };
  } catch (cause) {
    return {
      error: new Error(`Could not fetch ${url}`, { cause }),
      temporary: true,
    };
  }
};

/** The bytes at a URL. A failed connection, 429 or server error is tried again after a pause. */
export const fetchBytes = async (url, pause = 2000) => {
  for (let attempt = 1; ; attempt += 1) {
    const { bytes, error, temporary } = await attemptFetch(url);
    if (bytes !== undefined) return bytes;
    if (!temporary || attempt === ATTEMPTS) throw error;
    await setTimeout(pause * attempt);
  }
};
