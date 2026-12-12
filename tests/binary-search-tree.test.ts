import { BinarySearchTree } from '../data-structures/binary-search-tree';

describe('BinarySearchTree', () => {
  let bst: BinarySearchTree<number>;

  beforeEach(() => {
    bst = new BinarySearchTree<number>();
  });

  describe('Basic Operations', () => {
    test('should create empty tree', () => {
      expect(bst.isEmpty()).toBe(true);
      expect(bst.size()).toBe(0);
    });

    test('should insert and search values', () => {
      bst.insert(5);
      bst.insert(3);
      bst.insert(7);

      expect(bst.find(5)).toBe(true);
      expect(bst.find(3)).toBe(true);
      expect(bst.find(7)).toBe(true);
      expect(bst.find(1)).toBe(false);
      expect(bst.size()).toBe(3);
      expect(bst.isEmpty()).toBe(false);
    });

    test('should clear all nodes from tree', () => {
      bst.insert(5);
      bst.insert(3);
      bst.insert(7);

      bst.clear();
      expect(bst.isEmpty()).toBe(true);
      expect(bst.find(5)).toBe(false);
      expect(bst.min()).toBeUndefined();
      expect(bst.max()).toBeUndefined();
      expect(bst.size()).toBe(0);
    });
  });

  describe('Min/Max Operations', () => {
    test('should find min and max values', () => {
      bst.insert(5);
      bst.insert(3);
      bst.insert(7);
      bst.insert(1);
      bst.insert(9);

      expect(bst.min()).toBe(1);
      expect(bst.max()).toBe(9);
    });

    test('should return undefined min/max for empty tree', () => {
      expect(bst.min()).toBeUndefined();
      expect(bst.max()).toBeUndefined();
    });

    test('should handle min/max with unbalanced tree', () => {
      bst.insert(10);
      bst.insert(8);
      bst.insert(6);
      bst.insert(4);
      bst.insert(2);

      expect(bst.min()).toBe(2);
      expect(bst.max()).toBe(10);

      bst.remove(2);
      expect(bst.min()).toBe(4);

      bst.remove(10);
      expect(bst.max()).toBe(8);
    });
  });

  describe('Remove Operations', () => {
    test('should remove leaf nodes', () => {
      bst.insert(5);
      bst.insert(3);
      bst.insert(7);

      bst.remove(3);
      expect(bst.find(3)).toBe(false);
      expect(bst.find(5)).toBe(true);
      expect(bst.find(7)).toBe(true);
      expect(bst.size()).toBe(2);
    });

    test('should remove nodes with one child', () => {
      bst.insert(5);
      bst.insert(3);
      bst.insert(2);

      bst.remove(3);
      expect(bst.find(3)).toBe(false);
      expect(bst.find(5)).toBe(true);
      expect(bst.find(2)).toBe(true);
      expect(bst.size()).toBe(2);
    });

    test('should remove nodes with two children', () => {
      bst.insert(5);
      bst.insert(3);
      bst.insert(7);
      bst.insert(6);
      bst.insert(8);

      bst.remove(7);
      expect(bst.find(7)).toBe(false);
      expect(bst.find(5)).toBe(true);
      expect(bst.find(8)).toBe(true);
      expect(bst.find(6)).toBe(true);
      expect(bst.size()).toBe(4);
    });

    test('should handle removing root node', () => {
      bst.insert(5);
      bst.insert(3);
      bst.insert(7);

      bst.remove(5);
      expect(bst.find(5)).toBe(false);
      expect(bst.find(3)).toBe(true);
      expect(bst.find(7)).toBe(true);
      expect(bst.size()).toBe(2);
    });

    test('should handle removing non-existent values', () => {
      bst.insert(5);
      bst.insert(3);

      bst.remove(7);
      expect(bst.size()).toBe(2);
      expect(bst.find(5)).toBe(true);
      expect(bst.find(3)).toBe(true);
    });

    test('should handle complex removal scenario', () => {
      // Create a more complex tree structure
      bst.insert(10);
      bst.insert(5);
      bst.insert(15);
      bst.insert(3);
      bst.insert(7);
      bst.insert(13);
      bst.insert(17);
      bst.insert(1);
      bst.insert(4);
      bst.insert(6);
      bst.insert(8);

      // Remove nodes in specific order to test different cases
      bst.remove(5); // Remove node with two children
      expect(bst.size()).toBe(10);

      const result: number[] = [];
      bst.forEach((value) => result.push(value));
      expect(result).toEqual([1, 3, 4, 6, 7, 8, 10, 13, 15, 17]);

      bst.remove(15); // Remove another node with two children
      bst.remove(1); // Remove leaf node
      bst.remove(17); // Remove node with no left child
      bst.remove(3); // Remove node with one child

      const finalResult: number[] = [];
      bst.forEach((value) => finalResult.push(value));
      expect(finalResult).toEqual([4, 6, 7, 8, 10, 13]);
      expect(bst.size()).toBe(6);
    });
  });

  describe('Special Cases', () => {
    test('should not allow duplicate values', () => {
      const bst = new BinarySearchTree<number>();
      bst.insert(5);
      bst.insert(5); // Should not insert
      bst.insert(5); // Should not insert

      expect(bst.size()).toBe(1);
      bst.remove(5);
      expect(bst.size()).toBe(0);
      expect(bst.find(5)).toBe(false);
    });

    test('should work with custom comparator', () => {
      const reverseBst = new BinarySearchTree<number>((a, b) => a > b);
      reverseBst.insert(5);
      reverseBst.insert(3);
      reverseBst.insert(7);

      expect(reverseBst.min()).toBe(7);
      expect(reverseBst.max()).toBe(3);
    });

    test('should handle complex operations with custom comparator', () => {
      const customBst = new BinarySearchTree<string>(
        (a, b) => a.length < b.length || (a.length === b.length && a < b)
      );

      customBst.insert('cat');
      customBst.insert('dog');
      customBst.insert('elephant');
      customBst.insert('fox');
      customBst.insert('butterfly');

      expect(customBst.min()).toBe('cat');
      expect(customBst.max()).toBe('butterfly');

      const result: string[] = [];
      customBst.forEach((value) => result.push(value));
      expect(result).toEqual(['cat', 'dog', 'fox', 'elephant', 'butterfly']);
    });
  });

  describe('Equals Operations', () => {
    test('should consider empty trees equal', () => {
      const bst1 = new BinarySearchTree<number>();
      const bst2 = new BinarySearchTree<number>();
      expect(bst1.equals(bst2)).toBe(true);
    });

    test('should consider identical trees equal', () => {
      const bst1 = new BinarySearchTree<number>();
      const bst2 = new BinarySearchTree<number>();

      [5, 3, 7, 1, 9].forEach((val) => {
        bst1.insert(val);
        bst2.insert(val);
      });

      expect(bst1.equals(bst2)).toBe(true);
    });

    test('should consider trees with different values unequal', () => {
      const bst1 = new BinarySearchTree<number>();
      const bst2 = new BinarySearchTree<number>();

      bst1.insert(5);
      bst1.insert(3);
      bst1.insert(7);

      bst2.insert(5);
      bst2.insert(3);
      bst2.insert(8);

      expect(bst1.equals(bst2)).toBe(false);
    });

    test('should consider trees with different sizes unequal', () => {
      const bst1 = new BinarySearchTree<number>();
      const bst2 = new BinarySearchTree<number>();

      bst1.insert(5);
      bst1.insert(3);
      bst1.insert(7);

      bst2.insert(5);
      bst2.insert(3);

      expect(bst1.equals(bst2)).toBe(false);
    });

    test('should consider trees with the same values in different shapes equal', () => {
      const bst1 = new BinarySearchTree<number>();
      const bst2 = new BinarySearchTree<number>();
      const bst3 = new BinarySearchTree<number>();

      [1, 2, 3].forEach((val) => bst1.insert(val));
      [3, 2, 1].forEach((val) => bst2.insert(val));
      [2, 1, 3].forEach((val) => bst3.insert(val));

      expect(bst1.equals(bst2)).toBe(true);
      expect(bst2.equals(bst3)).toBe(true);
      expect(bst3.equals(bst1)).toBe(true);
    });

    test('should consider trees with different values of the same size unequal', () => {
      const bst1 = new BinarySearchTree<number>();
      const bst2 = new BinarySearchTree<number>();

      [5, 3, 7, 1].forEach((val) => bst1.insert(val));
      [1, 7, 3, 6].forEach((val) => bst2.insert(val));

      expect(bst1.equals(bst2)).toBe(false);
    });

    test('should work with custom comparator', () => {
      const bst1 = new BinarySearchTree<string>((a, b) => a.length < b.length);
      const bst2 = new BinarySearchTree<string>((a, b) => a.length < b.length);

      ['cat', 'elephant', 'dog'].forEach((val) => {
        bst1.insert(val);
        bst2.insert(val);
      });

      expect(bst1.equals(bst2)).toBe(true);

      bst2.insert('butterfly');
      expect(bst1.equals(bst2)).toBe(false);
    });

    test('should handle complex tree structures', () => {
      const bst1 = new BinarySearchTree<number>();
      const bst2 = new BinarySearchTree<number>();

      // Create identical complex structures
      [10, 5, 15, 3, 7, 13, 17, 1, 4, 6, 8].forEach((val) => {
        bst1.insert(val);
        bst2.insert(val);
      });

      expect(bst1.equals(bst2)).toBe(true);

      // Modify one tree
      bst1.remove(7);
      expect(bst1.equals(bst2)).toBe(false);

      // Make the same modification to the other tree
      bst2.remove(7);
      expect(bst1.equals(bst2)).toBe(true);
    });
  });

  describe('Traversal Operations', () => {
    test('should traverse tree in-order', () => {
      bst.insert(5);
      bst.insert(3);
      bst.insert(7);
      bst.insert(1);
      bst.insert(9);

      const result: number[] = [];
      bst.forEach((value) => result.push(value));
      expect(result).toEqual([1, 3, 5, 7, 9]);
    });

    test('should traverse tree pre-order', () => {
      bst.insert(5);
      bst.insert(3);
      bst.insert(7);
      bst.insert(1);
      bst.insert(9);

      const result: number[] = [];
      bst.forEach((value) => result.push(value), 'preorder');
      expect(result).toEqual([5, 3, 1, 7, 9]);
    });

    test('should traverse tree post-order', () => {
      bst.insert(5);
      bst.insert(3);
      bst.insert(7);
      bst.insert(1);
      bst.insert(9);

      const result: number[] = [];
      bst.forEach((value) => result.push(value), 'postorder');
      expect(result).toEqual([1, 3, 9, 7, 5]);
    });

    test('should handle forEach on empty tree', () => {
      const result: number[] = [];
      bst.forEach((value) => result.push(value));
      expect(result).toEqual([]);
    });

    test('should handle complex traversal scenarios', () => {
      // Create an unbalanced tree
      bst.insert(10);
      bst.insert(5);
      bst.insert(15);
      bst.insert(3);
      bst.insert(7);
      bst.insert(13);
      bst.insert(17);
      bst.insert(1);

      const inOrder: number[] = [];
      const preOrder: number[] = [];
      const postOrder: number[] = [];

      bst.forEach((value) => inOrder.push(value), 'inorder');
      bst.forEach((value) => preOrder.push(value), 'preorder');
      bst.forEach((value) => postOrder.push(value), 'postorder');

      expect(inOrder).toEqual([1, 3, 5, 7, 10, 13, 15, 17]);
      expect(preOrder).toEqual([10, 5, 3, 1, 7, 15, 13, 17]);
      expect(postOrder).toEqual([1, 3, 7, 5, 13, 17, 15, 10]);

      // Remove some nodes and verify traversal still works
      bst.remove(5);
      bst.remove(15);

      const newInOrder: number[] = [];
      bst.forEach((value) => newInOrder.push(value));
      expect(newInOrder).toEqual([1, 3, 7, 10, 13, 17]);
    });
  });
});

describe('BinarySearchTree with sorted input', () => {
  // Sorted input turns the unbalanced tree into a chain of this depth. Building such a tree
  // is quadratic, so the two trees are built once and shared by the tests below.
  const N = 20000;
  const ascending: number[] = Array.from({ length: N }, (_, i) => i);
  const descending: number[] = [...ascending].reverse();

  const collect = (
    tree: BinarySearchTree<number>,
    traversal: 'inorder' | 'preorder' | 'postorder'
  ): number[] => {
    const result: number[] = [];
    tree.forEach((value) => result.push(value), traversal);
    return result;
  };

  const rightChain = new BinarySearchTree<number>();
  const leftChain = new BinarySearchTree<number>();

  beforeAll(() => {
    ascending.forEach((value) => rightChain.insert(value));
    descending.forEach((value) => leftChain.insert(value));
  });

  test('should visit every element in order in all traversal modes', () => {
    expect(collect(rightChain, 'inorder')).toEqual(ascending);
    expect(collect(rightChain, 'preorder')).toEqual(ascending);
    expect(collect(rightChain, 'postorder')).toEqual(descending);

    expect(collect(leftChain, 'inorder')).toEqual(ascending);
    expect(collect(leftChain, 'preorder')).toEqual(descending);
    expect(collect(leftChain, 'postorder')).toEqual(ascending);
  });

  test('should compare two deep trees without throwing', () => {
    expect(() => rightChain.equals(leftChain)).not.toThrow();
    expect(rightChain.equals(leftChain)).toBe(true);
    expect(leftChain.equals(rightChain)).toBe(true);
  });

  test('should not change the size when removing missing values', () => {
    for (const tree of [rightChain, leftChain]) {
      tree.remove(N);
      tree.remove(-1);
      tree.remove(N / 2 + 0.5);
      expect(tree.size()).toBe(N);
    }
  });

  // This test modifies the shared trees, so it must stay last in this block.
  test('should remove the last, first and a middle element', () => {
    const middle = N / 2;
    const expected = ascending.filter((v) => v !== 0 && v !== middle && v !== N - 1);

    for (const tree of [rightChain, leftChain]) {
      tree.remove(N - 1);
      tree.remove(0);
      tree.remove(middle);

      expect(tree.size()).toBe(N - 3);
      expect(tree.find(N - 1)).toBe(false);
      expect(tree.find(0)).toBe(false);
      expect(tree.find(middle)).toBe(false);
      expect(tree.find(middle - 1)).toBe(true);
      expect(tree.find(middle + 1)).toBe(true);
      expect(tree.min()).toBe(1);
      expect(tree.max()).toBe(N - 2);
      expect(collect(tree, 'inorder')).toEqual(expected);
    }
    expect(rightChain.equals(leftChain)).toBe(true);
  });
});
