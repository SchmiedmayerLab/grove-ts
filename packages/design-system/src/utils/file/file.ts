//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Downloads provided file.
 *
 * The link is in the document while it is clicked, and the object URL is released a second later,
 * because some browsers start reading the URL only after `click()` returns.
 */
export const downloadFile = (
  src: File | Blob | MediaSource,
  fileName: string,
) => {
  const url = URL.createObjectURL(src);

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

/**
 * Converts base64 string to Blob.
 */
export const base64ToBlob = (
  base64Data: string,
  contentType = "",
  sliceSize = 512,
) => {
  const byteCharacters = atob(base64Data);
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
    const slice = byteCharacters.slice(offset, offset + sliceSize);

    byteArrays.push(
      Uint8Array.from(slice, (character) => character.charCodeAt(0)),
    );
  }

  return new Blob(byteArrays, { type: contentType });
};
