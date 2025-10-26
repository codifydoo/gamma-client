import { describe, it, expect } from 'vitest';
import { buildCursorParams, buildOffsetParams } from '../../src/util/pagination';

describe('Pagination Utilities', () => {
  describe('buildCursorParams', () => {
    it('should build cursor pagination params', () => {
      expect(buildCursorParams({})).toEqual({});
      expect(buildCursorParams({ limit: 10 })).toEqual({ limit: '10' });
      expect(buildCursorParams({ cursor: 'abc123' })).toEqual({ cursor: 'abc123' });
      expect(buildCursorParams({ limit: 10, cursor: 'abc123' })).toEqual({
        limit: '10',
        cursor: 'abc123',
      });
    });

    it('should handle undefined values', () => {
      expect(buildCursorParams({ limit: undefined })).toEqual({});
      expect(buildCursorParams({ cursor: undefined })).toEqual({});
    });
  });

  describe('buildOffsetParams', () => {
    it('should build offset pagination params', () => {
      expect(buildOffsetParams({})).toEqual({});
      expect(buildOffsetParams({ limit: 10 })).toEqual({ limit: '10' });
      expect(buildOffsetParams({ offset: 20 })).toEqual({ offset: '20' });
      expect(buildOffsetParams({ limit: 10, offset: 20 })).toEqual({
        limit: '10',
        offset: '20',
      });
    });

    it('should handle arrays', () => {
      const params = {
        types: ['event', 'market'],
        limit: 10,
        offset: 0,
      };
      expect(buildOffsetParams(params)).toEqual({
        types: 'event,market',
        limit: '10',
        offset: '0',
      });
    });

    it('should handle booleans', () => {
      const params = {
        active: true,
        limit: 10,
        offset: 0,
      };
      expect(buildOffsetParams(params)).toEqual({
        active: 'true',
        limit: '10',
        offset: '0',
      });
    });

    it('should handle numbers', () => {
      const params = {
        limit: 10,
        offset: 20,
        customNumber: 42,
      };
      expect(buildOffsetParams(params)).toEqual({
        limit: '10',
        offset: '20',
        customNumber: '42',
      });
    });

    it('should handle strings', () => {
      const params = {
        category: 'politics',
        limit: 10,
        offset: 0,
      };
      expect(buildOffsetParams(params)).toEqual({
        category: 'politics',
        limit: '10',
        offset: '0',
      });
    });

    it('should skip undefined and null values', () => {
      const params: any = {
        limit: 10,
        offset: 0,
        undefinedValue: undefined,
        nullValue: null,
        validValue: 'test',
      };
      expect(buildOffsetParams(params)).toEqual({
        limit: '10',
        offset: '0',
        validValue: 'test',
      });
    });
  });
});
