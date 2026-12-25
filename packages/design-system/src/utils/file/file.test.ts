//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { base64ToBlob, downloadFile } from "./file";

describe("downloadFile", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("clicks a download link in the document and releases the URL afterwards", () => {
    vi.useFakeTimers();
    const createObjectURL = vi.fn(() => "blob:file");
    const revokeObjectURL = vi.fn();
    vi.stubGlobal(
      "URL",
      Object.assign(class extends URL {}, { createObjectURL, revokeObjectURL }),
    );
    const clicked: Array<{
      href: string;
      download: string;
      connected: boolean;
    }> = [];
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      clicked.push({
        href: this.href,
        download: this.download,
        connected: this.isConnected,
      });
    });

    const file = new Blob(["{}"]);

    downloadFile(file, "data.json");

    expect(createObjectURL).toHaveBeenCalledExactlyOnceWith(file);
    expect(clicked).toEqual([
      { href: "blob:file", download: "data.json", connected: true },
    ]);
    expect(document.querySelector("a[download]")).toBeNull();
    vi.advanceTimersByTime(39_999);
    expect(revokeObjectURL).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(revokeObjectURL).toHaveBeenCalledExactlyOnceWith("blob:file");
  });
});

describe("base64ToBlob", () => {
  const readBytes = (blob: Blob) =>
    new Promise<number[]>((resolve, reject) => {
      const reader = new FileReader();
      reader.addEventListener("load", () =>
        resolve([...new Uint8Array(reader.result as ArrayBuffer)]),
      );
      reader.addEventListener("error", () => reject(new Error("Read failed.")));
      reader.readAsArrayBuffer(blob);
    });

  it("decodes binary data across slices", async () => {
    const bytes = [0, 127, 128, 200, 255];
    const base64 = btoa(String.fromCharCode(...bytes));

    const blob = base64ToBlob(base64, "image/png", 2);

    expect(blob.type).toBe("image/png");
    expect(await readBytes(blob)).toEqual(bytes);
  });

  it("has no content type by default", () => {
    const blob = base64ToBlob("");

    expect(blob.type).toBe("");
    expect(blob.size).toBe(0);
  });
});
