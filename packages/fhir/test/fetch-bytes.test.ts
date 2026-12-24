//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fetchBytes } from "../scripts/fetch-bytes.mjs";

const url = "https://packages.example/package.tgz";
const stubFetch = () => {
  const fetch = vi.fn<typeof globalThis.fetch>();
  vi.stubGlobal("fetch", fetch);
  return fetch;
};

describe("fetchBytes", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("tries again after a failed connection and a server error", async () => {
    const fetch = stubFetch()
      .mockRejectedValueOnce(new TypeError("fetch failed"))
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(new Response("package"));

    const bytes = await fetchBytes(url, 0);

    expect(new TextDecoder().decode(bytes)).toBe("package");
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it("gives up after three attempts and names the URL", async () => {
    const fetch = stubFetch().mockRejectedValue(new TypeError("fetch failed"));

    await expect(fetchBytes(url, 0)).rejects.toThrow(url);
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it("does not repeat a request the server refuses", async () => {
    const fetch = stubFetch().mockResolvedValue(
      new Response(null, { status: 404 }),
    );

    await expect(fetchBytes(url, 0)).rejects.toThrow("404");
    expect(fetch).toHaveBeenCalledOnce();
  });
});
