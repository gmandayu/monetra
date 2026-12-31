/**
 * Validates that a monetary amount is a safe integer.
 * Values may be positive, zero, or negative.
 */
export function assertSafeMinorUnits(value: number): void {
    if (!Number.isSafeInteger(value)) {
        throw new RangeError('Amount must be a safe integer.');
    }
}

/**
 * Adds two monetary amounts represented in minor units.
 */
export function addMinorUnits(a: number, b: number): number {
    assertSafeMinorUnits(a);
    assertSafeMinorUnits(b);

    const result = a + b;

    assertSafeMinorUnits(result);

    return result;
}

/**
 * Subtracts two monetary amounts represented in minor units.
 */
export function subtractMinorUnits(a: number, b: number): number {
    assertSafeMinorUnits(a);
    assertSafeMinorUnits(b);

    const result = a - b;

    assertSafeMinorUnits(result);

    return result;
}
