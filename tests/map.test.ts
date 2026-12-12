import { Map } from '../data-structures/map';

describe('Map', () => {
  let map: Map<string, number>;

  beforeEach(() => {
    map = new Map<string, number>();
  });

  describe('initialization', () => {
    test('should start empty', () => {
      expect(map.isEmpty()).toBe(true);
      expect(map.size()).toBe(0);
    });

    test('should initialize with custom comparator', () => {
      const reverseMap = new Map<string, number>((a, b) => a > b);
      reverseMap.insert('a', 1);
      reverseMap.insert('b', 2);
      reverseMap.insert('c', 3);

      const keys: string[] = [];
      reverseMap.forEach((key) => keys.push(key));
      expect(keys).toEqual(['c', 'b', 'a']);
    });
  });

  describe('insertion and lookup', () => {
    test('should insert and find key-value pairs correctly', () => {
      map.insert('one', 1);
      map.insert('two', 2);
      map.insert('three', 3);

      expect(map.isEmpty()).toBe(false);
      expect(map.size()).toBe(3);
      expect(map.find('one')).toBe(1);
      expect(map.find('two')).toBe(2);
      expect(map.find('three')).toBe(3);
      expect(map.find('four')).toBeUndefined();
    });

    test('should handle duplicate keys by updating values', () => {
      map.insert('test', 1);
      map.insert('test', 2);
      map.insert('test', 3);

      expect(map.size()).toBe(1);
      expect(map.find('test')).toBe(3);
    });

    test('should handle inserting undefined or null values', () => {
      map.insert('undefined', undefined as any);
      map.insert('null', null as any);

      expect(map.find('undefined')).toBeUndefined();
      expect(map.find('null')).toBeNull();
      expect(map.size()).toBe(2);
    });

    test('should handle large number of insertions', () => {
      const numInsertions = 1000;
      for (let i = 0; i < numInsertions; i++) {
        map.insert(`key${i}`, i);
      }
      expect(map.size()).toBe(numInsertions);
      expect(map.find('key500')).toBe(500);
    });
  });

  describe('deletion', () => {
    test('should delete key-value pairs correctly', () => {
      map.insert('one', 1);
      map.insert('two', 2);
      map.insert('three', 3);

      expect(map.size()).toBe(3);

      map.delete('two');
      expect(map.find('two')).toBeUndefined();
      expect(map.size()).toBe(2);

      map.delete('one');
      expect(map.find('one')).toBeUndefined();
      expect(map.size()).toBe(1);
    });

    test('should handle deleting non-existent keys', () => {
      map.insert('one', 1);
      map.insert('two', 2);

      const initialSize = map.size();
      map.delete('three');

      expect(map.size()).toBe(initialSize);
    });

    test('should clear all entries', () => {
      map.insert('one', 1);
      map.insert('two', 2);
      map.insert('three', 3);

      expect(map.isEmpty()).toBe(false);

      map.clear();

      expect(map.isEmpty()).toBe(true);
      expect(map.size()).toBe(0);
    });

    test('should handle repeated delete operations', () => {
      map.insert('test', 1);
      map.delete('test');
      map.delete('test');
      map.delete('test');

      expect(map.size()).toBe(0);
      expect(map.find('test')).toBeUndefined();
    });

    test('should handle delete after clear', () => {
      map.insert('one', 1);
      map.clear();
      map.delete('one');

      expect(map.size()).toBe(0);
      expect(map.find('one')).toBeUndefined();
    });
  });

  describe('iteration', () => {
    test('should iterate over all key-value pairs', () => {
      const entries: [string, number][] = [
        ['one', 1],
        ['two', 2],
        ['three', 3]
      ];

      entries.forEach(([key, value]) => map.insert(key, value));

      const result: [string, number][] = [];
      map.forEach((key, value) => {
        result.push([key, value]);
      });

      expect(result).toHaveLength(entries.length);
      entries.forEach(([key, value]) => {
        expect(result).toContainEqual([key, value]);
      });
    });

    test('should iterate in order based on keys', () => {
      map.insert('c', 3);
      map.insert('a', 1);
      map.insert('b', 2);

      const keys: string[] = [];
      map.forEach((key) => {
        keys.push(key);
      });

      expect(keys).toEqual(['a', 'b', 'c']);
    });

    test('should handle empty map', () => {
      const mockCallback = jest.fn();
      map.forEach(mockCallback);
      expect(mockCallback).not.toHaveBeenCalled();
    });

    test('should handle iteration after modifications', () => {
      map.insert('a', 1);
      map.insert('b', 2);
      map.insert('c', 3);

      map.delete('b');
      map.insert('d', 4);

      const result: string[] = [];
      map.forEach((key) => result.push(key));

      expect(result).toEqual(['a', 'c', 'd']);
    });

    test('should handle callback that modifies the map', () => {
      map.insert('a', 1);
      map.insert('b', 2);

      map.forEach((key, value) => {
        map.insert(key, value * 2);
      });

      expect(map.find('a')).toBe(2);
      expect(map.find('b')).toBe(4);
    });
  });

  describe('equality', () => {
    test('should consider empty maps equal', () => {
      const map1 = new Map<string, number>();
      const map2 = new Map<string, number>();
      expect(map1.equals(map2)).toBe(true);
    });

    test('should consider maps with same key-value pairs equal', () => {
      const map1 = new Map<string, number>();
      const map2 = new Map<string, number>();

      map1.insert('a', 1);
      map1.insert('b', 2);
      map1.insert('c', 3);

      map2.insert('a', 1);
      map2.insert('b', 2);
      map2.insert('c', 3);

      expect(map1.equals(map2)).toBe(true);
    });

    test('should consider maps with different values for same keys unequal', () => {
      const map1 = new Map<string, number>();
      const map2 = new Map<string, number>();

      map1.insert('a', 1);
      map1.insert('b', 2);

      map2.insert('a', 1);
      map2.insert('b', 3);

      expect(map1.equals(map2)).toBe(false);
    });

    test('should consider maps with different keys unequal', () => {
      const map1 = new Map<string, number>();
      const map2 = new Map<string, number>();

      map1.insert('a', 1);
      map1.insert('b', 2);

      map2.insert('a', 1);
      map2.insert('c', 2);

      expect(map1.equals(map2)).toBe(false);
    });

    test('should consider maps with different sizes unequal', () => {
      const map1 = new Map<string, number>();
      const map2 = new Map<string, number>();

      map1.insert('a', 1);
      map1.insert('b', 2);

      map2.insert('a', 1);

      expect(map1.equals(map2)).toBe(false);
    });

    test('should consider maps with the same entries inserted in different orders equal', () => {
      const map1 = new Map<number, string>();
      const map2 = new Map<number, string>();

      [1, 2, 3, 4, 5, 6, 7, 8].forEach((key) => map1.insert(key, `v${key}`));
      [8, 7, 6, 5, 4, 3, 2, 1].forEach((key) => map2.insert(key, `v${key}`));

      expect(map1.equals(map2)).toBe(true);
      expect(map2.equals(map1)).toBe(true);
    });

    test('should consider maps with different entries of the same size unequal', () => {
      const map1 = new Map<number, string>();
      const map2 = new Map<number, string>();
      const map3 = new Map<number, string>();

      [1, 2, 3, 4, 5, 6, 7, 8].forEach((key) => map1.insert(key, `v${key}`));
      [8, 7, 6, 5, 4, 3, 2, 9].forEach((key) => map2.insert(key, `v${key}`));
      [8, 7, 6, 5, 4, 3, 2, 1].forEach((key) => map3.insert(key, key === 4 ? 'other' : `v${key}`));

      expect(map1.equals(map2)).toBe(false);
      expect(map1.equals(map3)).toBe(false);
    });

    test('should handle comparison with null/undefined', () => {
      const map1 = new Map<string, number>();
      map1.insert('a', 1);

      expect(map1.equals(null as any)).toBe(false);
      expect(map1.equals(undefined as any)).toBe(false);
    });
  });

  describe('edge cases', () => {
    test('should handle special characters in keys', () => {
      const specialKeys = ['!@#$', '   ', '\n\t', ''];
      specialKeys.forEach((key, index) => {
        map.insert(key, index);
      });

      specialKeys.forEach((key, index) => {
        expect(map.find(key)).toBe(index);
      });
    });

    test('should handle operations after clear', () => {
      map.insert('a', 1);
      map.clear();
      map.insert('b', 2);

      expect(map.size()).toBe(1);
      expect(map.find('a')).toBeUndefined();
      expect(map.find('b')).toBe(2);
    });
  });
});
