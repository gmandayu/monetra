import { describe, expect, it } from 'vitest';
import { addMinorUnits, assertSafeMinorUnits, subtractMinorUnits } from './money';

describe('assertSafeMinorUnits', () => {
    it('accepts safe integers', () => {
        expect(() => assertSafeMinorUnits(25000)).not.toThrow();
        expect(() => assertSafeMinorUnits(0)).not.toThrow();
        expect(() => assertSafeMinorUnits(-5000)).not.toThrow();
    });

    it('rejects decimal values', () => {
        expect(() => assertSafeMinorUnits(100.5)).toThrow(RangeError);
    });

    it('rejects unsafe integers', () => {
        expect(() => assertSafeMinorUnits(Number.MAX_SAFE_INTEGER + 1)).toThrow(RangeError);
    });

    it('rejects non-finite values', () => {
        expect(() => assertSafeMinorUnits(Number.NaN)).toThrow(RangeError);
        expect(() => assertSafeMinorUnits(Number.POSITIVE_INFINITY)).toThrow(RangeError);
    });
});

describe('addMinorUnits', () => {
    it('adds monetary amounts correctly', () => {
        expect(addMinorUnits(25000, 15000)).toBe(40000);
    });

    it('supports negative amounts', () => {
        expect(addMinorUnits(25000, -5000)).toBe(20000);
    });

    it('rejects invalid inputs', () => {
        expect(() => addMinorUnits(100.5, 200)).toThrow(RangeError);
    });

    it('rejects overflow results', () => {
        expect(() => addMinorUnits(Number.MAX_SAFE_INTEGER, 1)).toThrow(RangeError);
    });
});

describe('subtractMinorUnits', () => {
    it('subtracts monetary amounts correctly', () => {
        expect(subtractMinorUnits(50000, 20000)).toBe(30000);
    });

    it('supports negative results', () => {
        expect(subtractMinorUnits(10000, 15000)).toBe(-5000);
    });

    it('rejects invalid inputs', () => {
        expect(() => subtractMinorUnits(100, 10.5)).toThrow(RangeError);
    });

    it('rejects overflow results', () => {
        expect(() => subtractMinorUnits(-Number.MAX_SAFE_INTEGER, 1)).toThrow(RangeError);
    });
});
