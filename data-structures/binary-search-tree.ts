import { Comparator } from '../types';
import { BaseCollection } from './base-collection';

export interface BinarySearchTree<T> {
  insert(element: T): void;
  remove(element: T): void;
  find(element: T): boolean;
  min(): T | undefined;
  max(): T | undefined;
  forEach(callback: (element: T) => void, traversal?: 'inorder' | 'preorder' | 'postorder'): void;
}

class TreeNode<T> {
  value: T;
  left: TreeNode<T> | null;
  right: TreeNode<T> | null;

  constructor(value: T) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export class BinarySearchTree<T> extends BaseCollection<T> implements BinarySearchTree<T> {
  private root: TreeNode<T> | null;
  private comparator: Comparator<T>;
  private nodeCount: number;

  constructor(comparator: Comparator<T> = (a: T, b: T) => a < b) {
    super();
    this.root = null;
    this.comparator = comparator;
    this.nodeCount = 0;
  }

  /**
   * Inserts a value into the BST if it doesn't already exist
   */
  insert(value: T): void {
    const newNode = new TreeNode(value);
    if (!this.root) {
      this.root = newNode;
      this.nodeCount++;
      return;
    }
    let current = this.root;
    while (true) {
      if (this.comparator(value, current.value)) {
        if (current.left === null) {
          current.left = newNode;
          this.nodeCount++;
          break;
        }
        current = current.left;
      } else if (this.isEqual(value, current.value)) {
        return;
      } else {
        if (current.right === null) {
          current.right = newNode;
          this.nodeCount++;
          break;
        }
        current = current.right;
      }
    }
  }

  /**
   * Searches for a value in the BST. Returns true if found, false otherwise
   */
  find(value: T): boolean {
    let current = this.root;
    while (current !== null) {
      if (this.isEqual(value, current.value)) {
        return true;
      }
      if (this.comparator(value, current.value)) {
        current = current.left;
      } else {
        current = current.right;
      }
    }
    return false;
  }

  /**
   * Returns the minimum value in the BST, or undefined if tree is empty
   */
  min(): T | undefined {
    if (!this.root) return undefined;
    let current = this.root;
    while (current.left !== null) {
      current = current.left;
    }
    return current.value;
  }

  /**
   * Returns the maximum value in the BST, or undefined if tree is empty
   */
  max(): T | undefined {
    if (!this.root) return undefined;
    let current = this.root;
    while (current.right !== null) {
      current = current.right;
    }
    return current.value;
  }

  /**
   * Removes a value from the BST if it exists
   */
  remove(value: T): void {
    // Find the node and its parent with a loop, so that degenerate (list-shaped) trees
    // cannot overflow the call stack.
    let parent: TreeNode<T> | null = null;
    let node: TreeNode<T> | null = this.root;
    while (node !== null) {
      if (this.comparator(value, node.value)) {
        parent = node;
        node = node.left;
      } else if (this.comparator(node.value, value)) {
        parent = node;
        node = node.right;
      } else {
        break;
      }
    }
    if (node === null) return;
    this.removeNode(node, parent);
    this.nodeCount--;
  }

  /**
   * Unlinks the given node from the tree. The parent is null when the node is the root.
   */
  private removeNode(node: TreeNode<T>, parent: TreeNode<T> | null): void {
    if (node.left !== null && node.right !== null) {
      // Node with two children: copy the value of its in-order successor (the minimum of
      // the right subtree) into it, then unlink the successor, which has no left child.
      let successorParent: TreeNode<T> = node;
      let successor: TreeNode<T> = node.right;
      while (successor.left !== null) {
        successorParent = successor;
        successor = successor.left;
      }
      node.value = successor.value;
      node = successor;
      parent = successorParent;
    }

    // The node now has at most one child, which takes its place.
    const child: TreeNode<T> | null = node.left !== null ? node.left : node.right;
    if (parent === null) {
      this.root = child;
    } else if (parent.left === node) {
      parent.left = child;
    } else {
      parent.right = child;
    }
  }

  private isEqual(a: T, b: T): boolean {
    // Two values are equal if neither is less than the other
    return !this.comparator(a, b) && !this.comparator(b, a);
  }

  /**
   * Executes a callback function for each element in the BST in-order traversal
   */
  forEach(
    callback: (element: T) => void,
    traversal: 'inorder' | 'preorder' | 'postorder' = 'inorder'
  ): void {
    switch (traversal) {
      case 'inorder':
        this.inorderTraversal(this.root, callback);
        break;
      case 'preorder':
        this.preorderTraversal(this.root, callback);
        break;
      case 'postorder':
        this.postorderTraversal(this.root, callback);
        break;
      default:
        this.inorderTraversal(this.root, callback);
    }
  }

  private inorderTraversal(node: TreeNode<T> | null, callback: (element: T) => void): void {
    // Iterative, so that degenerate (list-shaped) trees cannot overflow the call stack.
    const stack: TreeNode<T>[] = [];
    let current: TreeNode<T> | null = node;
    while (current !== null || stack.length > 0) {
      while (current !== null) {
        stack.push(current);
        current = current.left;
      }
      const next: TreeNode<T> = stack.pop()!;
      callback(next.value);
      current = next.right;
    }
  }

  private preorderTraversal(node: TreeNode<T> | null, callback: (element: T) => void): void {
    if (node === null) return;
    const stack: TreeNode<T>[] = [node];
    while (stack.length > 0) {
      const current: TreeNode<T> = stack.pop()!;
      callback(current.value);
      // Push the right child first so that the left subtree is visited first.
      if (current.right !== null) stack.push(current.right);
      if (current.left !== null) stack.push(current.left);
    }
  }

  private postorderTraversal(node: TreeNode<T> | null, callback: (element: T) => void): void {
    const stack: TreeNode<T>[] = [];
    let current: TreeNode<T> | null = node;
    let lastVisited: TreeNode<T> | null = null;
    while (current !== null || stack.length > 0) {
      if (current !== null) {
        stack.push(current);
        current = current.left;
      } else {
        const top: TreeNode<T> = stack[stack.length - 1];
        if (top.right !== null && top.right !== lastVisited) {
          // Visit the right subtree before the node itself.
          current = top.right;
        } else {
          callback(top.value);
          lastVisited = stack.pop()!;
        }
      }
    }
  }

  /**
   * Returns true if the BST is empty, false otherwise
   */
  isEmpty(): boolean {
    return this.root === null;
  }

  /**
   * Removes all nodes from the BST
   */
  clear(): void {
    this.root = null;
    this.nodeCount = 0;
  }

  /**
   * Returns the number of nodes in the BST.
   */
  size(): number {
    return this.nodeCount;
  }

  /**
   * Checks if two BSTs contain the same values, compared with this tree's comparator.
   * The shape of the trees (which depends on insertion order) does not matter.
   */
  equals(other: BinarySearchTree<T>): boolean {
    if (!other || !(other instanceof BinarySearchTree)) return false;
    if (this.size() !== other.size()) return false;

    const thisValues: T[] = [];
    const otherValues: T[] = [];
    this.inorderTraversal(this.root, (value) => thisValues.push(value));
    other.inorderTraversal(other.root, (value) => otherValues.push(value));

    for (let i = 0; i < thisValues.length; i++) {
      if (!this.isEqual(thisValues[i], otherValues[i])) return false;
    }
    return true;
  }
}
