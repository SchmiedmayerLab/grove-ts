//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/** An exact decimal number: `coefficient` times ten to the power of `exponent`. */
export interface Decimal {
  readonly coefficient: bigint;
  readonly exponent: number;
}

/** Withings states a power of ten; Swift bounds it to 16 bits, which also bounds the digits here. */
const EXPONENT_LIMIT = 32_767;

/** Reads a number, or its text, by its shortest decimal form, never through binary arithmetic. */
export const decimal = (value: number | string): Decimal | undefined => {
  const match = /^(-?\d+)(?:\.(\d+))?(?:e([+-]\d+))?$/u.exec(String(value));
  if (match === null) return undefined;
  const [, whole = "", fraction = "", exponent = "0"] = match;
  return {
    coefficient: BigInt(whole + fraction),
    exponent: Number(exponent) - fraction.length,
  };
};

/** The value times a power of ten, or `undefined` for a power out of bounds. */
export const scale = (value: Decimal, power: number): Decimal | undefined =>
  Math.abs(power) > EXPONENT_LIMIT
    ? undefined
    : { ...value, exponent: value.exponent + power };

/** Below, at or above zero, as the exact value is less than, equal to or greater than the bound. */
export const compare = (
  { coefficient, exponent }: Decimal,
  bound: number,
): number => {
  const other = decimal(bound);
  if (other === undefined) return Number.NaN;
  const shared = Math.min(exponent, other.exponent);
  const difference =
    coefficient * 10n ** BigInt(exponent - shared) -
    other.coefficient * 10n ** BigInt(other.exponent - shared);
  if (difference === 0n) return 0;
  return difference < 0n ? -1 : 1;
};

const divideHalfEven = (dividend: bigint, divisor: bigint): bigint => {
  const quotient = dividend / divisor;
  const twice = 2n * (dividend % divisor);
  const magnitude = twice < 0n ? -twice : twice;
  const away =
    magnitude > divisor || (magnitude === divisor && quotient % 2n !== 0n);
  if (!away) return quotient;
  return dividend < 0n ? quotient - 1n : quotient + 1n;
};

/**
 * Whole seconds in units of `divisor` seconds, rounded half to even at four decimal places, or
 * `undefined` for a duration that does not fit its session.
 */
export const duration = (
  seconds: number,
  divisor: 60 | 3600,
  fits: boolean,
): Decimal | undefined =>
  fits && Number.isSafeInteger(seconds) && seconds >= 0
    ? {
        coefficient: divideHalfEven(BigInt(seconds) * 10_000n, BigInt(divisor)),
        exponent: -4,
      }
    : undefined;

/** The plain decimal text without insignificant zeros. */
const text = ({ coefficient, exponent }: Decimal): string => {
  if (coefficient === 0n) return "0";
  const sign = coefficient < 0n ? "-" : "";
  const digits = coefficient.toString().replace("-", "");
  if (exponent >= 0) return sign + digits + "0".repeat(exponent);
  const padded = digits.padStart(1 - exponent, "0");
  let end = padded.length;
  while (end > padded.length + exponent && padded[end - 1] === "0") end -= 1;
  const whole = sign + padded.slice(0, exponent);
  return end === padded.length + exponent
    ? whole
    : `${whole}.${padded.slice(exponent, end)}`;
};

/** The shortest decimal of the nearest double, the guide's one rounding of a scaled double. */
export const nearestDouble = (value: Decimal): Decimal | undefined =>
  decimal(Number(text(value)));

/** The JSON number that states exactly this value, or `undefined` if none does. */
export const jsonNumber = (value: Decimal): number | undefined => {
  const exact = text(value);
  const number = Number(exact);
  return String(number) === exact ? number : undefined;
};
