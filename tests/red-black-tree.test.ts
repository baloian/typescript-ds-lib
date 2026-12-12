import { RedBlackTree } from '../data-structures/red-black-tree';

describe('RedBlackTree', () => {
  let tree: RedBlackTree<number, number>;

  beforeEach(() => {
    tree = new RedBlackTree<number, number>();
  });

  describe('Initialization', () => {
    test('should start empty', () => {
      expect(tree.isEmpty()).toBe(true);
      expect(tree.size()).toBe(0);
    });

    test('should initialize with custom comparator', () => {
      const reverseTree = new RedBlackTree<number, number>((a, b) => b < a);
      reverseTree.insert(1, 1);
      reverseTree.insert(2, 2);
      const values: number[] = [];
      reverseTree.forEach((_, value) => values.push(value));
      expect(values).toEqual([2, 1]);
    });
  });

  describe('Insertion', () => {
    test('should insert values correctly', () => {
      tree.insert(5, 5);
      tree.insert(3, 3);
      tree.insert(7, 7);

      expect(tree.isEmpty()).toBe(false);
      expect(tree.size()).toBe(3);
      expect(tree.find(5)).toBe(5);
      expect(tree.find(3)).toBe(3);
      expect(tree.find(7)).toBe(7);
      expect(tree.find(1)).toBeUndefined();
    });

    test('should handle duplicate inserts', () => {
      tree.insert(5, 1);
      tree.insert(5, 2);
      tree.insert(5, 3);

      expect(tree.size()).toBe(1);
      expect(tree.find(5)).toBe(3);
    });

    test('should handle large number of insertions', () => {
      const values = Array.from({ length: 1000 }, (_, i) => i);
      values.forEach((v) => tree.insert(v, v));
      expect(tree.size()).toBe(1000);

      // Verify some random values
      expect(tree.find(42)).toBe(42);
      expect(tree.find(999)).toBe(999);
      expect(tree.find(500)).toBe(500);
    });
  });

  describe('Removal', () => {
    test('should remove values correctly', () => {
      tree.insert(5, 5);
      tree.insert(3, 3);
      tree.insert(7, 7);
      tree.insert(1, 1);
      tree.insert(9, 9);

      expect(tree.size()).toBe(5);

      tree.remove(3);
      expect(tree.find(3)).toBeUndefined();
      expect(tree.size()).toBe(4);

      tree.remove(5);
      expect(tree.find(5)).toBeUndefined();
      expect(tree.size()).toBe(3);
    });

    test('should handle removing non-existent values', () => {
      tree.insert(5, 5);
      tree.insert(3, 3);

      const initialSize = tree.size();
      tree.remove(7);

      expect(tree.size()).toBe(initialSize);
    });

    test('should handle removing root node', () => {
      tree.insert(5, 5);
      tree.insert(3, 3);
      tree.insert(7, 7);

      tree.remove(5);
      expect(tree.find(5)).toBeUndefined();
      expect(tree.size()).toBe(2);
      expect(tree.find(3)).toBe(3);
      expect(tree.find(7)).toBe(7);
    });

    test('should handle removing all nodes sequentially', () => {
      [5, 3, 7, 1, 9].forEach((v) => tree.insert(v, v));

      [5, 3, 7, 1, 9].forEach((v) => {
        tree.remove(v);
        expect(tree.find(v)).toBeUndefined();
      });

      expect(tree.isEmpty()).toBe(true);
    });
  });

  describe('Clear operation', () => {
    test('should clear all nodes', () => {
      tree.insert(5, 5);
      tree.insert(3, 3);
      tree.insert(7, 7);

      expect(tree.isEmpty()).toBe(false);

      tree.clear();

      expect(tree.isEmpty()).toBe(true);
      expect(tree.size()).toBe(0);
    });

    test('should handle clear on empty tree', () => {
      tree.clear();
      expect(tree.isEmpty()).toBe(true);
      expect(tree.size()).toBe(0);
    });
  });

  describe('Size management', () => {
    test('should maintain correct size after operations', () => {
      expect(tree.size()).toBe(0);

      tree.insert(1, 1);
      expect(tree.size()).toBe(1);

      tree.insert(2, 2);
      tree.insert(3, 3);
      expect(tree.size()).toBe(3);

      tree.remove(2);
      expect(tree.size()).toBe(2);

      tree.clear();
      expect(tree.size()).toBe(0);
    });

    test('should handle rapid insertions and deletions', () => {
      for (let i = 0; i < 100; i++) {
        tree.insert(i, i);
      }
      expect(tree.size()).toBe(100);

      for (let i = 0; i < 50; i++) {
        tree.remove(i);
      }
      expect(tree.size()).toBe(50);

      for (let i = 0; i < 25; i++) {
        tree.insert(i, i);
      }
      expect(tree.size()).toBe(75);
    });
  });

  describe('Iteration', () => {
    test('should iterate through values in order using forEach', () => {
      tree.insert(5, 50);
      tree.insert(3, 30);
      tree.insert(7, 70);
      tree.insert(1, 10);
      tree.insert(9, 90);

      const keys: number[] = [];
      const values: number[] = [];

      tree.forEach((key, value) => {
        keys.push(key);
        values.push(value);
      });

      expect(keys).toEqual([1, 3, 5, 7, 9]);
      expect(values).toEqual([10, 30, 50, 70, 90]);
    });

    test('should handle forEach on empty tree', () => {
      const values: number[] = [];
      tree.forEach((_, value) => values.push(value));
      expect(values).toEqual([]);
    });

    test('should maintain order after multiple operations', () => {
      const nums = [5, 3, 7, 1, 9, 2, 8, 4, 6];
      nums.forEach((n) => tree.insert(n, n * 10));

      const values: number[] = [];
      tree.forEach((_, value) => values.push(value));
      expect(values).toEqual([10, 20, 30, 40, 50, 60, 70, 80, 90]);
    });
  });

  describe('Equality', () => {
    test('should consider trees with the same entries inserted in different orders equal', () => {
      const tree1 = new RedBlackTree<number, number>();
      const tree2 = new RedBlackTree<number, number>();

      [1, 2, 3, 4, 5, 6, 7, 8].forEach((k) => tree1.insert(k, k * 10));
      [5, 1, 8, 3, 7, 2, 6, 4].forEach((k) => tree2.insert(k, k * 10));

      expect(tree1.equals(tree2)).toBe(true);
      expect(tree2.equals(tree1)).toBe(true);
    });

    test('should compare values deeply when entries were inserted in different orders', () => {
      const tree1 = new RedBlackTree<number, { list: number[] }>();
      const tree2 = new RedBlackTree<number, { list: number[] }>();

      [1, 2, 3, 4, 5, 6, 7, 8].forEach((k) => tree1.insert(k, { list: [k] }));
      [8, 7, 6, 5, 4, 3, 2, 1].forEach((k) => tree2.insert(k, { list: [k] }));
      expect(tree1.equals(tree2)).toBe(true);

      tree2.insert(4, { list: [40] });
      expect(tree1.equals(tree2)).toBe(false);
    });

    test('should consider trees with different keys of the same size unequal', () => {
      const tree1 = new RedBlackTree<number, number>();
      const tree2 = new RedBlackTree<number, number>();

      [1, 2, 3, 4, 5, 6, 7, 8].forEach((k) => tree1.insert(k, k));
      [9, 8, 7, 6, 5, 4, 3, 2].forEach((k) => tree2.insert(k, k));

      expect(tree1.equals(tree2)).toBe(false);
    });

    test('should consider empty trees equal', () => {
      const tree1 = new RedBlackTree<number, number>();
      const tree2 = new RedBlackTree<number, number>();
      expect(tree1.equals(tree2)).toBe(true);
    });

    test('should consider trees with same key-value pairs equal', () => {
      const tree1 = new RedBlackTree<number, number>();
      const tree2 = new RedBlackTree<number, number>();

      [5, 3, 7, 1, 9].forEach((v) => {
        tree1.insert(v, v * 10);
        tree2.insert(v, v * 10);
      });

      expect(tree1.equals(tree2)).toBe(true);
    });

    test('should consider trees with different values unequal', () => {
      const tree1 = new RedBlackTree<number, number>();
      const tree2 = new RedBlackTree<number, number>();

      [5, 3, 7].forEach((v) => tree1.insert(v, v * 10));
      [5, 3, 7].forEach((v) => tree2.insert(v, v * 20));

      expect(tree1.equals(tree2)).toBe(false);
    });

    test('should consider trees with different keys unequal', () => {
      const tree1 = new RedBlackTree<number, number>();
      const tree2 = new RedBlackTree<number, number>();

      [5, 3, 7].forEach((v) => tree1.insert(v, v));
      [5, 3, 8].forEach((v) => tree2.insert(v, v));

      expect(tree1.equals(tree2)).toBe(false);
    });

    test('should consider trees with different sizes unequal', () => {
      const tree1 = new RedBlackTree<number, number>();
      const tree2 = new RedBlackTree<number, number>();

      [5, 3, 7].forEach((v) => tree1.insert(v, v));
      [5, 3].forEach((v) => tree2.insert(v, v));

      expect(tree1.equals(tree2)).toBe(false);
    });
  });
});

describe('Red-black invariants', () => {
  // Mirrors the internal Color enum of red-black-tree.ts (RED = 0, BLACK = 1).
  const RED = 0;
  const BLACK = 1;

  interface InspectableNode {
    key: number;
    color: number;
    left: InspectableNode | null;
    right: InspectableNode | null;
    parent: InspectableNode | null;
  }

  /**
   * Checks every red-black property of the tree and returns its black height
   * (the number of black nodes on any path from the root down to an empty leaf).
   */
  function assertValidRedBlackTree(tree: RedBlackTree<number, number>): number {
    const root: InspectableNode | null = (tree as any).root;
    if (root === null) {
      expect(tree.size()).toBe(0);
      return 0;
    }
    if (root.color !== BLACK) throw new Error('Root is not black');
    if (root.parent !== null) throw new Error('Root has a parent');

    let count = 0;
    const check = (node: InspectableNode | null, min: number, max: number): number => {
      if (node === null) return 0;
      count++;
      if (node.key <= min || node.key >= max) {
        throw new Error(`BST ordering violated at key ${node.key}`);
      }
      for (const child of [node.left, node.right]) {
        if (child === null) continue;
        if (child.parent !== node) throw new Error(`Wrong parent link at key ${child.key}`);
        if (node.color === RED && child.color === RED) {
          throw new Error(`Red node ${node.key} has a red child ${child.key}`);
        }
      }
      const leftHeight = check(node.left, min, node.key);
      const rightHeight = check(node.right, node.key, max);
      if (leftHeight !== rightHeight) {
        throw new Error(`Black heights differ at key ${node.key}: ${leftHeight} vs ${rightHeight}`);
      }
      return leftHeight + (node.color === BLACK ? 1 : 0);
    };

    const blackHeight = check(root, -Infinity, Infinity);
    if (count !== tree.size())
      throw new Error(`Node count ${count} does not match size ${tree.size()}`);
    return blackHeight;
  }

  function treeHeight(tree: RedBlackTree<number, number>): number {
    const depth = (node: InspectableNode | null): number =>
      node === null ? 0 : 1 + Math.max(depth(node.left), depth(node.right));
    return depth((tree as any).root);
  }

  let tree: RedBlackTree<number, number>;

  beforeEach(() => {
    tree = new RedBlackTree<number, number>();
  });

  test('should stay valid after removing black leaves (insert 2, 1, 3, 4; remove 4, remove 1)', () => {
    [2, 1, 3, 4].forEach((k) => tree.insert(k, k));
    assertValidRedBlackTree(tree);
    tree.remove(4);
    assertValidRedBlackTree(tree);
    tree.remove(1);
    assertValidRedBlackTree(tree);
    expect(tree.size()).toBe(2);
    expect(tree.find(2)).toBe(2);
    expect(tree.find(3)).toBe(3);
  });

  test('should not throw on a removal sequence that used to break the tree', () => {
    const operations =
      '+20 +5 +15 +26 +16 +4 +6 +23 +19 +25 +1 +13 +10 +18 +21 +22 +3 +17 -5 +14 +7 +11 +2 +12 ' +
      '-6 +24 +9 +8 -14 -9 -8 -13';

    expect(() => {
      for (const op of operations.split(' ')) {
        const key = Number(op.slice(1));
        if (op[0] === '+') {
          tree.insert(key, key);
        } else {
          tree.remove(key);
        }
      }
    }).not.toThrow();

    assertValidRedBlackTree(tree);
    expect(tree.size()).toBe(20);
  });

  test('should match a reference Map over random inserts and removes', () => {
    // Deterministic linear congruential generator, so failures are reproducible.
    let seed = 42;
    const random = (): number => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };

    const reference = new globalThis.Map<number, number>();
    for (let i = 1; i <= 5000; i++) {
      const key = Math.floor(random() * 300);
      if (random() < 0.55) {
        tree.insert(key, i);
        reference.set(key, i);
      } else {
        tree.remove(key);
        reference.delete(key);
      }

      if (i % 50 === 0) {
        assertValidRedBlackTree(tree);
        expect(tree.size()).toBe(reference.size);
        for (const [k, v] of reference) {
          expect(tree.find(k)).toBe(v);
        }
        const keys: number[] = [];
        tree.forEach((k) => keys.push(k));
        expect(keys).toEqual([...reference.keys()].sort((a, b) => a - b));
      }
    }
  });

  test('should keep logarithmic height after removing half of the keys', () => {
    for (let i = 0; i < 1024; i++) tree.insert(i, i);
    for (let i = 0; i < 1024; i += 2) tree.remove(i);

    const n = tree.size();
    expect(n).toBe(512);
    const blackHeight = assertValidRedBlackTree(tree);
    expect(blackHeight).toBeLessThanOrEqual(Math.log2(n + 1) + 1);
    expect(treeHeight(tree)).toBeLessThanOrEqual(2 * Math.log2(n + 1));
  });
});
