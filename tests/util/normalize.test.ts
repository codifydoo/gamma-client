import { describe, it, expect } from 'vitest';
import { parseJsonArray, toNumber, toNumberArray, toStringArray } from '../../src/util/normalize';

describe('Normalization Utilities', () => {
  describe('parseJsonArray', () => {
    it('should parse valid JSON string arrays', () => {
      expect(parseJsonArray('["a", "b", "c"]')).toEqual(['a', 'b', 'c']);
      expect(parseJsonArray('[1, 2, 3]')).toEqual([1, 2, 3]);
      expect(parseJsonArray('[]')).toEqual([]);
    });

    it('should return undefined for invalid JSON', () => {
      expect(parseJsonArray('invalid-json')).toBeUndefined();
      expect(parseJsonArray('{"not": "array"}')).toBeUndefined();
      expect(parseJsonArray('')).toBeUndefined();
    });

    it('should return undefined for non-string inputs', () => {
      expect(parseJsonArray(123)).toBeUndefined();
      expect(parseJsonArray(null)).toBeUndefined();
      expect(parseJsonArray(undefined)).toBeUndefined();
    });

    it('should return array as-is if already an array', () => {
      const input = ['a', 'b', 'c'];
      expect(parseJsonArray(input)).toEqual(input);
    });
  });

  describe('toNumber', () => {
    it('should convert string numbers to numbers', () => {
      expect(toNumber('123')).toBe(123);
      expect(toNumber('123.45')).toBe(123.45);
      expect(toNumber('0')).toBe(0);
    });

    it('should return number as-is', () => {
      expect(toNumber(123)).toBe(123);
      expect(toNumber(123.45)).toBe(123.45);
    });

    it('should return undefined for invalid inputs', () => {
      expect(toNumber('not-a-number')).toBeUndefined();
      expect(toNumber(null)).toBeUndefined();
      expect(toNumber(undefined)).toBeUndefined();
    });

    it('should handle empty string', () => {
      expect(toNumber('')).toBeUndefined();
    });
  });

  describe('toNumberArray', () => {
    it('should convert JSON string array to number array', () => {
      expect(toNumberArray('[1, 2, 3]')).toEqual([1, 2, 3]);
      expect(toNumberArray('[1.5, 2.5, 3.5]')).toEqual([1.5, 2.5, 3.5]);
    });

    it('should convert array of strings to numbers', () => {
      expect(toNumberArray(['1', '2', '3'])).toEqual([1, 2, 3]);
      expect(toNumberArray(['1.5', '2.5', '3.5'])).toEqual([1.5, 2.5, 3.5]);
    });

    it('should return undefined for invalid inputs', () => {
      expect(toNumberArray('invalid-json')).toBeUndefined();
      expect(toNumberArray('["a", "b"]')).toBeUndefined();
      expect(toNumberArray(['a', 'b'])).toBeUndefined();
    });

    it('should return undefined if any element is invalid', () => {
      expect(toNumberArray(['1', 'invalid', '3'])).toBeUndefined();
    });
  });

  describe('toStringArray', () => {
    it('should convert JSON string array to string array', () => {
      expect(toStringArray('["a", "b", "c"]')).toEqual(['a', 'b', 'c']);
    });

    it('should convert array to string array', () => {
      expect(toStringArray([1, 2, 3])).toEqual(['1', '2', '3']);
      expect(toStringArray(['a', 'b', 'c'])).toEqual(['a', 'b', 'c']);
    });

    it('should return undefined for invalid inputs', () => {
      expect(toStringArray('invalid-json')).toBeUndefined();
      expect(toStringArray(null)).toBeUndefined();
      expect(toStringArray(undefined)).toBeUndefined();
    });
  });
});
