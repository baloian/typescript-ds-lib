import { Comparator } from '../types';
import { BaseCollection } from './base-collection';
import { Utils } from './utils';

export interface RedBlackTree<K, V> {
  insert(key: K, value: V): void;
  remove(key: K): void;
  find(key: K): V | undefined;
  min(): V | undefined;
  max(): V | undefined;
  forEach(callback: (key: K, value: V) => void): void;
}

enum Color {
  RED,
  BLACK
}

class RBNode<K, V> {
  key: K;
  value: V;
  color: Color;
  left: RBNode<K, V> | null;
  right: RBNode<K, V> | null;
  parent: RBNode<K, V> | null;

  constructor(key: K, value: V) {
    this.key = key;
    this.value = value;
    this.color = Color.RED;
    this.left = null;
    this.right = null;
    this.parent = null;
  }
}

export class RedBlackTree<K, V> extends BaseCollection<V> implements RedBlackTree<K, V> {
  private root: RBNode<K, V> | null;
  private nodeCount: number;
  private comparator: Comparator<K>;

  constructor(comparator: Comparator<K> = (a: K, b: K) => a < b) {
    super();
    this.root = null;
    this.nodeCount = 0;
    this.comparator = comparator;
  }

  private rotateLeft(node: RBNode<K, V>): void {
    const rightChild: RBNode<K, V> | null = node.right!;
    node.right = rightChild.left;
    if (rightChild.left !== null) {
      rightChild.left.parent = node;
    }
    rightChild.parent = node.parent;
    if (node.parent === null) {
      this.root = rightChild;
    } else if (node === node.parent.left) {
      node.parent.left = rightChild;
    } else {
      node.parent.right = rightChild;
    }
    rightChild.left = node;
    node.parent = rightChild;
  }

  private rotateRight(node: RBNode<K, V>): void {
    const leftChild: RBNode<K, V> | null = node.left!;
    node.left = leftChild.right;
    if (leftChild.right !== null) {
      leftChild.right.parent = node;
    }
    leftChild.parent = node.parent;
    if (node.parent === null) {
      this.root = leftChild;
    } else if (node === node.parent.right) {
      node.parent.right = leftChild;
    } else {
      node.parent.left = leftChild;
    }
    leftChild.right = node;
    node.parent = leftChild;
  }

  private fixInsert(node: RBNode<K, V>): void {
    while (node !== this.root && node.parent?.color === Color.RED) {
      if (node.parent === node.parent.parent?.left) {
        const uncle: RBNode<K, V> | null = node.parent.parent.right;

        if (uncle?.color === Color.RED) {
          node.parent.color = Color.BLACK;
          uncle.color = Color.BLACK;
          node.parent.parent.color = Color.RED;
          node = node.parent.parent;
        } else {
          if (node === node.parent.right) {
            node = node.parent;
            this.rotateLeft(node);
          }
          node.parent!.color = Color.BLACK;
          node.parent!.parent!.color = Color.RED;
          this.rotateRight(node.parent!.parent!);
        }
      } else {
        const uncle: RBNode<K, V> | null | undefined = node.parent.parent?.left;
        if (uncle?.color === Color.RED) {
          node.parent.color = Color.BLACK;
          uncle.color = Color.BLACK;
          node.parent.parent!.color = Color.RED;
          node = node.parent.parent!;
        } else {
          if (node === node.parent.left) {
            node = node.parent;
            this.rotateRight(node);
          }
          node.parent!.color = Color.BLACK;
          node.parent!.parent!.color = Color.RED;
          this.rotateLeft(node.parent!.parent!);
        }
      }
    }
    this.root!.color = Color.BLACK;
  }

  insert(key: K, value: V): void {
    const newNode: RBNode<K, V> = new RBNode(key, value);
    let parent: RBNode<K, V> | null = null;
    let current: RBNode<K, V> | null = this.root;
    while (current !== null) {
      parent = current;
      if (this.comparator(key, current.key)) {
        current = current.left;
      } else if (this.comparator(current.key, key)) {
        current = current.right;
      } else {
        // Key already exists, update value
        current.value = value;
        return;
      }
    }

    newNode.parent = parent;

    if (parent === null) {
      this.root = newNode;
    } else if (this.comparator(key, parent.key)) {
      parent.left = newNode;
    } else {
      parent.right = newNode;
    }

    this.nodeCount++;
    this.fixInsert(newNode);
  }

  private findNode(key: K): RBNode<K, V> | null {
    let current: RBNode<K, V> | null = this.root;
    while (current !== null) {
      if (this.isEqual(key, current.key)) {
        return current;
      }
      current = this.comparator(key, current.key) ? current.left : current.right;
    }
    return null;
  }

  find(key: K): V | undefined {
    const node: RBNode<K, V> | null = this.findNode(key);
    return node ? node.value : undefined;
  }

  private findMinNode(node: RBNode<K, V>): RBNode<K, V> {
    let current: RBNode<K, V> | null = node;
    while (current?.left !== null) {
      current = current.left;
    }
    return current;
  }

  min(): V | undefined {
    if (!this.root) return undefined;
    return this.findMinNode(this.root).value;
  }

  private findMaxNode(node: RBNode<K, V>): RBNode<K, V> {
    let current: RBNode<K, V> | null = node;
    while (current?.right !== null) {
      current = current.right;
    }
    return current;
  }

  max(): V | undefined {
    if (!this.root) return undefined;
    return this.findMaxNode(this.root).value;
  }

  remove(key: K): void {
    const node: RBNode<K, V> | null = this.findNode(key);
    if (node) {
      this.nodeCount--;
      this.deleteNode(node);
    }
  }

  private deleteNode(node: RBNode<K, V>): void {
    let x: RBNode<K, V> | null;
    // Parent of x, tracked separately because x may be null (there is no NIL sentinel).
    let xParent: RBNode<K, V> | null;
    let y: RBNode<K, V> = node;
    let originalColor: Color = y.color;

    if (node.left === null) {
      x = node.right;
      xParent = node.parent;
      this.transplant(node, node.right);
    } else if (node.right === null) {
      x = node.left;
      xParent = node.parent;
      this.transplant(node, node.left);
    } else {
      y = this.findMinNode(node.right);
      originalColor = y.color;
      x = y.right;

      if (y.parent === node) {
        xParent = y;
        if (x) x.parent = y;
      } else {
        xParent = y.parent;
        this.transplant(y, y.right);
        y.right = node.right;
        y.right.parent = y;
      }

      this.transplant(node, y);
      y.left = node.left;
      y.left.parent = y;
      y.color = node.color;
    }

    // Removing a black node shortens the black height of its path, which must be fixed
    // even when the replacement x is null (an empty leaf), not only when x is a real node.
    if (originalColor === Color.BLACK) {
      this.fixDelete(x, xParent);
    }
  }

  private transplant(u: RBNode<K, V>, v: RBNode<K, V> | null): void {
    if (u.parent === null) {
      this.root = v;
    } else if (u === u.parent.left) {
      u.parent.left = v;
    } else {
      u.parent.right = v;
    }
    if (v !== null) {
      v.parent = u.parent;
    }
  }

  private isBlack(node: RBNode<K, V> | null): boolean {
    return node === null || node.color === Color.BLACK;
  }

  private fixDelete(x: RBNode<K, V> | null, parent: RBNode<K, V> | null): void {
    while (x !== this.root && this.isBlack(x) && parent !== null) {
      if (x === parent.left) {
        // The sibling exists: the path through x is one black node short.
        let w: RBNode<K, V> = parent.right!;

        if (w.color === Color.RED) {
          w.color = Color.BLACK;
          parent.color = Color.RED;
          this.rotateLeft(parent);
          w = parent.right!;
        }

        if (this.isBlack(w.left) && this.isBlack(w.right)) {
          w.color = Color.RED;
          x = parent;
          parent = x.parent;
        } else {
          if (this.isBlack(w.right)) {
            w.left!.color = Color.BLACK;
            w.color = Color.RED;
            this.rotateRight(w);
            w = parent.right!;
          }

          w.color = parent.color;
          parent.color = Color.BLACK;
          w.right!.color = Color.BLACK;
          this.rotateLeft(parent);
          x = this.root;
          parent = null;
        }
      } else {
        let w: RBNode<K, V> = parent.left!;

        if (w.color === Color.RED) {
          w.color = Color.BLACK;
          parent.color = Color.RED;
          this.rotateRight(parent);
          w = parent.left!;
        }

        if (this.isBlack(w.right) && this.isBlack(w.left)) {
          w.color = Color.RED;
          x = parent;
          parent = x.parent;
        } else {
          if (this.isBlack(w.left)) {
            w.right!.color = Color.BLACK;
            w.color = Color.RED;
            this.rotateLeft(w);
            w = parent.left!;
          }

          w.color = parent.color;
          parent.color = Color.BLACK;
          w.left!.color = Color.BLACK;
          this.rotateRight(parent);
          x = this.root;
          parent = null;
        }
      }
    }
    if (x !== null) {
      x.color = Color.BLACK;
    }
  }

  isEmpty(): boolean {
    return this.root === null;
  }

  size(): number {
    return this.nodeCount;
  }

  clear(): void {
    this.root = null;
    this.nodeCount = 0;
  }

  private isEqual(a: K, b: K): boolean {
    // Two values are equal if neither is less than the other
    return !this.comparator(a, b) && !this.comparator(b, a);
  }

  private inorderTraversal(node: RBNode<K, V> | null, callback: (key: K, value: V) => void): void {
    const stack: RBNode<K, V>[] = [];
    let current: RBNode<K, V> | null = node;
    while (current !== null || stack.length > 0) {
      while (current !== null) {
        stack.push(current);
        current = current.left;
      }
      const next: RBNode<K, V> = stack.pop()!;
      callback(next.key, next.value);
      current = next.right;
    }
  }

  forEach(callback: (key: K, value: V) => void): void {
    this.inorderTraversal(this.root, callback);
  }

  /**
   * Checks if two red-black trees contain the same key-value pairs. Keys are compared with
   * this tree's comparator and values with Utils.equals. The shape of the trees (which
   * depends on insertion order) does not matter.
   * Returns false if comparing with null/undefined.
   */
  equals(other: RedBlackTree<K, V>): boolean {
    if (!other || !(other instanceof RedBlackTree)) return false;
    if (this.size() !== other.size()) return false;

    const thisEntries: [K, V][] = [];
    const otherEntries: [K, V][] = [];
    this.inorderTraversal(this.root, (key, value) => thisEntries.push([key, value]));
    other.inorderTraversal(other.root, (key, value) => otherEntries.push([key, value]));

    for (let i = 0; i < thisEntries.length; i++) {
      const [thisKey, thisValue] = thisEntries[i];
      const [otherKey, otherValue] = otherEntries[i];
      if (!this.isEqual(thisKey, otherKey) || !Utils.equals(thisValue, otherValue)) return false;
    }
    return true;
  }
}
