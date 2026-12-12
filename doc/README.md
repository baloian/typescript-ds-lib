# TypeScript Data Structure and Algorithm Library Documentation
This library provides a collection of commonly used data structures and algorithms implemented in TypeScript. Each data structure and algorithm is designed to be type-safe and efficient.

## Data Structures
- [Binary Search Tree](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#binary-search-tree)
- [Deque](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#deque)
- [Doubly Linked List](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#doubly-linked-list)
- [Graph](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#graph)
- [Hash Table](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#hash-table)
- [Heap](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#heap)
- [Linked List](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#linked-list)
- [LRU Cache](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#lru-cache)
- [Map](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#map)
- [Matrix](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#matrix)  
- [Priority Queue](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#priority-queue)
- [Queue](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#queue)
- [Red-Black Tree](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#red-black-tree)
- [Set](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#set)
- [Stack](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#stack)
- [Trie](https://github.com/baloian/typescript-ds-lib/blob/master/doc/README.md#trie)

## Algorithms
- [Binary Search](https://github.com/baloian/typescript-ds-lib/tree/algo/doc#binary-search)
- [Jaro–Winkler Similarity](https://github.com/baloian/typescript-ds-lib/tree/master/doc#jaro-winkler-similarity)
- [Levenshtein Distance](https://github.com/baloian/typescript-ds-lib/tree/master/doc#levenshtein-distance)
- [Longest Common Subsequence](https://github.com/baloian/typescript-ds-lib/tree/master/doc#longest-common-subsequence)
- [Shuffle](https://github.com/baloian/typescript-ds-lib/tree/algo/doc#shuffle)


# Binary Search Tree
A binary search tree (BST) implementation in TypeScript that stores values in an ordered tree structure, with smaller values to the left and larger values to the right.

The tree is not self-balancing: inserting values in sorted order produces a tree as deep as the number of values, so operations take O(n) time in the worst case. Traversal and removal are iterative and work at any depth.

## Constructor
`constructor(comparator: Comparator<T> = (a: T, b: T) => a < b)` - Creates a new binary search tree with the given comparator.

## Methods
`insert(value: T)` - Inserts a new value into the binary search tree.   
`find(value: T)` - Searches for a value in the binary search tree.  
`min()` - Returns the minimum value stored in the tree.  
`max()` - Returns the maximum value stored in the tree.  
`remove(value: T)` - Removes a value from the binary search tree if it exists.  
`forEach(callback: (element: T) => void, traversal: 'inorder' | 'preorder' | 'postorder' = 'inorder')` - Executes a callback function for each element in the BST.  
`isEmpty()` - Checks if the binary search tree is empty.  
`clear()` - Removes all nodes from the binary search tree.  
`size()` - Returns the total number of nodes in the binary search tree.  
`equals(other: BinarySearchTree<T>): boolean` - Checks if this binary search tree contains the same values as another binary search tree, compared with the comparator. The shape of the trees, which depends on insertion order, does not matter.  

### Example Usage
```typescript
import { BinarySearchTree } from 'typescript-ds-lib';

const bst: BinarySearchTree<number> = new BinarySearchTree<number>();

bst.insert(10);
bst.insert(5);
bst.insert(15);

console.log(bst.find(5));   // true
console.log(bst.min());     // 5
console.log(bst.max());     // 15
```


# Deque
A double-ended queue (Deque) implementation in TypeScript that allows insertion and deletion of elements from both ends of the queue. It is backed by a doubly linked list, so pushing, popping and reading at either end take O(1) time.

## Constructor
`constructor()` - Creates a new deque.

## Methods
`pushFront(value: T)` - Adds an element to the front of the deque.  
`pushBack(value: T)` - Adds an element to the back of the deque.  
`popFront()` - Removes and returns the front element of the deque.  
`popBack()` - Removes and returns the back element of the deque.  
`front()` - Returns the front element without removing it.  
`back()` - Returns the back element without removing it.  
`isEmpty()` - Checks if the deque is empty.  
`clear()` - Removes all elements from the deque.  
`size()` - Returns the total number of elements in the deque.  
`equals(other: Deque<T>): boolean` - Checks if this deque is equal to another deque.  

### Example Usage
```typescript
import { Deque } from 'typescript-ds-lib';

const deque: Deque<number> = new Deque<number>();

deque.pushBack(1);    // deque: [1]
deque.pushFront(2);   // deque: [2,1]
deque.pushBack(3);    // deque: [2,1,3]

console.log(deque.front());  // 2
console.log(deque.back());   // 3
console.log(deque.size());   // 3

deque.popFront();     // deque: [1,3]
deque.popBack();      // deque: [1]
```


# Doubly Linked List
A doubly linked list implementation in TypeScript that stores elements in a sequence of nodes, where each node has pointers to both the previous and next nodes. This enables O(1) removal and repositioning of arbitrary nodes when a node reference is available.

Unlike the singly linked `LinkedList`, `DoublyLinkedList` is well suited for algorithms that need to move or remove elements in the middle of the list without traversing from the head.

## Constructor
`constructor()` - Creates a new doubly linked list.

## Methods
`pushBack(element: T)` - Adds a new element to the end of the list. Returns the created node.  
`pushFront(element: T)` - Adds a new element to the beginning of the list. Returns the created node.  
`popBack()` - Removes and returns the last element from the list.  
`popFront()` - Removes and returns the first element from the list.  
`removeNode(node: DoublyLinkedListNode<T>)` - Removes the given node from the list in O(1).  
`moveToFront(node: DoublyLinkedListNode<T>)` - Moves the given node to the front of the list in O(1).  
`front()` - Returns the first element without removing it.  
`back()` - Returns the last element without removing it.  
`forEach(callback: (element: T) => void)` - Applies a function to each element of the list.  
`isEmpty()` - Checks if the list is empty.  
`clear()` - Removes all elements from the list.  
`size()` - Returns the total number of elements in the list.  
`equals(other: DoublyLinkedList<T>): boolean` - Checks if this list is equal to another list.  

### Example Usage
```typescript
import { DoublyLinkedList } from 'typescript-ds-lib';

const list: DoublyLinkedList<number> = new DoublyLinkedList<number>();

list.pushBack(1);     // list: [1]
list.pushBack(2);     // list: [1,2]
const middle = list.pushBack(3); // list: [1,2,3]

list.moveToFront(middle);        // list: [3,1,2]
console.log(list.front());       // 3
console.log(list.back());        // 2

list.removeNode(middle);         // list: [1,2]
console.log(list.size());        // 2
```


# Graph
A graph implementation in TypeScript that provides operations for graph manipulation, such as adding and removing vertices and edges.

Two types of graphs are supported:
- `MatrixGraph` for dense graphs (many edges)
- `LinkedListGraph` for sparse graphs (few edges)

## Methods
`addVertex(vertex: V)` - Adds a new vertex to the graph.  
`removeVertex(vertex: V)` - Removes a vertex from the graph, together with all edges to and from it. The remaining vertices and edges are unaffected.  
`addEdge(from: V, to: V, weight: W = 1 as W)` - Adds a new edge between two vertices with the specified weight.  
`removeEdge(from: V, to: V)` - Removes an edge between two vertices.  
`getNeighbors(vertex: V)` - Gets all neighbors of a vertex. Returns an empty array if the vertex doesn't exist.  
`getEdgeWeight(from: V, to: V)` - Gets the weight of an edge between two vertices. Returns undefined if either vertex doesn't exist or there is no edge.  
`getVertices()` - Gets all vertices in the graph as an array.  
`hasVertex(vertex: V)` - Checks if a vertex exists in the graph.  
`hasEdge(from: V, to: V)` - Checks if an edge exists between two vertices.  
`vertexCount()` - Returns the number of vertices in the graph.  
`edgeCount()` - Returns the number of edges in the graph.  
`clear()` - Clears all vertices and edges from the graph.  
`size()` - Returns the number of vertices in the graph.  
`isEmpty()` - Checks if the graph has no vertices.  
`equals(other: BaseGraph<V, W>): boolean` - Checks if this graph has the same vertices and the same edges with the same weights as another graph. A `MatrixGraph` and a `LinkedListGraph` can be compared with each other.  


### Example Usage
```typescript
import { MatrixGraph, LinkedListGraph } from 'typescript-ds-lib';

// LinkedList-based graph (good for sparse graphs)
const sparseGraph = new LinkedListGraph<string, number>();
sparseGraph.addEdge('A', 'B', 5);
sparseGraph.addEdge('B', 'C', 3);

// Matrix-based graph (good for dense graphs)
const denseGraph = new MatrixGraph<string, number>();
denseGraph.addEdge('A', 'B', 5);
denseGraph.addEdge('B', 'C', 3);

denseGraph.removeVertex('A');                    // also removes the edge A -> B
denseGraph.addEdge('D', 'B', 4);
console.log(denseGraph.getEdgeWeight('D', 'B')); // 4
console.log(denseGraph.getNeighbors('B'));       // ['C']
console.log(denseGraph.edgeCount());             // 2
```


# Hash Table
A hash table implementation in TypeScript that provides efficient key-value pair storage and retrieval using a hash function for indexing.

**NOTE:** If a key is an instance of a class that provides a `hashCode()` and/or `equals()` methods, those methods will be used for generating the hash value and comparing keys instead of the default hashing algorithm. This allows for custom hash implementations for complex key types. `hashCode()` may return any number, including negative, fractional or `NaN` values; it is mapped to a valid bucket.


## Constructor
`constructor(capacity: number = 4096)` - Creates a new hash table with the specified capacity. A fractional capacity is rounded down; a capacity below 1 falls back to the default of 4096.

## Methods
`insert(key: K, value: V)` - Inserts or updates a key-value pair in the hash table.  
`get(key: K)` - Retrieves the value associated with the given key.  
`remove(key: K)` - Removes a key-value pair from the hash table.  
`forEach(callback: (key: K, value: V) => void)` - Executes a callback function for each key-value pair in the hash table.  
`isEmpty()` - Checks if the hash table is empty. 
`clear()` - Removes all key-value pairs from the hash table.  
`size()` - Returns the number of key-value pairs in the hash table.  
`equals(other: HashTable<K, V>): boolean` - Checks if this hash table is equal to another hash table.  

### Example Usage
```typescript
import { HashTable } from 'typescript-ds-lib';

const hashTable: HashTable<string, number> = new HashTable<string, number>();

hashTable.insert('one', 1);
hashTable.insert('two', 2);
hashTable.insert('three', 3);

console.log(hashTable.get('two'));     // 2
console.log(hashTable.isEmpty());      // false
console.log(hashTable.size());         // 3

hashTable.remove("one");
```


# Heap
A heap implementation in TypeScript that maintains elements in a heap structure, where each element has a priority value determining its position in the heap.

## Constructor
`constructor(comparator: Comparator<T> = (a: T, b: T) => a < b)` - Creates a new heap with the given comparator.

## Methods
`push(value: T)` - Adds an element to the heap.  
`pop()` - Removes and returns the element with the highest priority.  
`top()` - Returns the element with the highest priority without removing it.  
`isEmpty()` - Checks if the heap is empty.  
`clear()` - Removes all elements from the heap.  
`size()` - Returns the number of elements in the heap.  
`equals(other: Heap<T>): boolean` - Checks if this heap is equal to another heap.  

# Linked List
A singly linked list implementation in TypeScript that stores elements in a sequence of nodes, where each node points to the next node in the sequence.

## Constructor
`constructor()` - Creates a new linked list.

## Methods
`pushBack(value: T)` - Adds a new element to the end of the linked list.  
`pushFront(value: T)` - Adds a new element to the beginning of the linked list.  
`popBack()` - Removes and returns the last element from the linked list.   
`popFront()` - Removes and returns the first element from the linked list.   
`front()` - Returns the first element without removing it.  
`back()` - Returns the last element without removing it.  
`insert(value: T, position: number)` - Inserts a new element at the specified position.  
`insertBefore(value: T, condition: (element: T) => boolean)` - Inserts a new element before the first element that satisfies the condition.  
`insertAfter(value: T, condition: (element: T) => boolean)` - Inserts a new element after the first element that satisfies the condition.  
`removeIf(condition: (element: T) => boolean)` - Removes all elements that satisfy the condition.  
`removeAt(position: number)` - Removes the element at the specified position.  
`forEach(callback: (element: T) => void)` - Applies a function to each element of the linked list.  
`get(position: number)` - Returns the element at the specified position.  
`isEmpty()` - Checks if the linked list is empty.  
`clear()` - Removes all elements from the linked list.  
`size()` - Returns the total number of elements in the linked list.  
`equals(other: LinkedList<T>): boolean` - Checks if this linked list is equal to another linked list.  

### Example Usage
```typescript
import { LinkedList } from 'typescript-ds-lib';

const list: LinkedList<number> = new LinkedList<number>();

list.pushBack(1);     // list: [1]
list.pushBack(2);     // list: [1,2]
list.pushFront(0);    // list: [0,1,2]

console.log(list.get(1));      // 1
console.log(list.size());      // 3

list.removeAt(0);   // list: [1,2]
list.removeAt(1);   // list: [1]
```


# LRU Cache
A least recently used (LRU) cache implementation in TypeScript that stores a fixed number of key-value pairs and evicts the least recently accessed entry when capacity is exceeded.

The cache is built from a `HashTable` for O(1) key lookup and a `DoublyLinkedList` for O(1) recency tracking. All core operations run in O(1) average time.

## Constructor
`constructor(capacity: number)` - Creates a new LRU cache with the given maximum number of entries. Capacity must be greater than 0.

## Methods
`get(key: K)` - Retrieves the value for a key and marks it as most recently used. Returns undefined if the key is not present.  
`put(key: K, value: V)` - Inserts or updates a key-value pair and marks it as most recently used. Evicts the least recently used entry when capacity is exceeded.  
`has(key: K)` - Checks whether a key exists in the cache without changing recency order.  
`peek(key: K)` - Returns the value for a key without changing recency order.  
`remove(key: K)` - Removes a key-value pair from the cache. Returns true if the key existed.  
`capacity()` - Returns the maximum number of entries the cache can hold.  
`forEach(callback: (key: K, value: V) => void)` - Executes a callback for each key-value pair in recency order (most recent first).  
`isEmpty()` - Checks if the cache is empty.  
`clear()` - Removes all entries from the cache.  
`size()` - Returns the current number of entries in the cache.  
`equals(other: LRUCache<K, V>): boolean` - Checks if this cache is equal to another cache with the same capacity and entries.  

### Example Usage
```typescript
import { LRUCache } from 'typescript-ds-lib';

const cache: LRUCache<string, number> = new LRUCache<string, number>(2);

cache.put('a', 1);    // cache: { a: 1 }
cache.put('b', 2);    // cache: { a: 1, b: 2 }
cache.get('a');       // 1, cache: { b: 2, a: 1 } ('a' is now most recent)
cache.put('c', 3);    // evicts 'b', cache: { a: 1, c: 3 }

console.log(cache.has('b'));  // false
console.log(cache.get('a'));  // 1
console.log(cache.get('c'));  // 3
console.log(cache.size());    // 2
console.log(cache.capacity()); // 2

cache.peek('a');              // 1 (does not change recency)
cache.put('d', 4);            // evicts 'a' because 'c' was accessed more recently via get()
console.log(cache.has('a'));  // false
```


# Map
A map implementation in TypeScript that maintains key-value pairs in sorted order based on the keys, implemented as a red-black tree. `insert`, `find` and `remove` run in O(log n) time.

## Constructor
`constructor(comparator: Comparator<K> = (a: K, b: K) => a < b)` - Creates a new map with the given comparator.

## Methods
`insert(key: K, value: V)` - Inserts or updates a key-value pair in the map.  
`find(key: K)` - Retrieves the value associated with the given key.  
`remove(key: K)` - Removes a key-value pair from the map.  
`forEach(callback: (key: K, value: V) => void)` - Executes a callback function for each key-value pair in the map.  
`isEmpty()` - Checks if the map is empty.  
`clear()` - Removes all key-value pairs from the map.  
`size()` - Returns the number of key-value pairs in the map.  
`equals(other: Map<K, V>): boolean` - Checks if this map contains the same key-value pairs as another map, regardless of insertion order. Keys are compared with the comparator and values are compared deeply.  

### Example Usage
```typescript
import { Map as OrderedMap } from 'typescript-ds-lib';

const map: OrderedMap<string, number> = new OrderedMap<string, number>();

map.insert('apple', 1);
map.insert('banana', 2);
map.insert('cherry', 3);

console.log(map.find('banana'));   // 2
console.log(map.find('apple'));    // 1
console.log(map.size());           // 3

map.remove('apple');
console.log(map.size());           // 2
```


# Priority Queue
A priority queue implementation in TypeScript that maintains elements in a heap structure, where each element has a priority value determining its position in the queue.

## Constructor
`constructor(comparator: Comparator<T> = (a: T, b: T) => a > b)` - Creates a new priority queue with the given comparator .

## Methods
`push(value: T)` - Adds an element to the priority queue.  
`pop()` - Removes and returns the element with the highest priority.  
`front()` - Returns the highest priority element without removing it.  
`isEmpty()` - Checks if the priority queue is empty.  
`clear()` - Removes all elements from the priority queue.  
`size()` - Returns the number of elements in the priority queue.  
`equals(other: PriorityQueue<T>): boolean` - Checks if this priority queue is equal to another priority queue.  

### Example Usage
```typescript
import { PriorityQueue } from 'typescript-ds-lib';

const pq: PriorityQueue<number> = new PriorityQueue<number>();

pq.push(10);    // Will be third priority
pq.push(30);    // Will be first priority
pq.push(20);    // Will be second priority

console.log(pq.front()); // 30 (highest value has highest priority)
console.log(pq.size());  // 3

pq.pop();                // Removes 30
console.log(pq.front()); // 20 (next highest value)
```


# Queue
A queue implementation in TypeScript that follows the First-In-First-Out (FIFO) principle, where elements are added to the back and removed from the front of the queue.

## Constructor
`constructor()` - Creates a new queue.

## Methods
`push(value: T)` - Adds an element to the back of the queue.  
`pop()` - Removes and returns the element from the front of the queue.  
`front()` - Returns the front element without removing it.  
`isEmpty()` - Checks if the queue is empty.  
`clear()` - Removes all elements from the queue.  
`size()` - Returns the number of elements in the queue.  
`equals(other: Queue<T>): boolean` - Checks if this queue is equal to another queue.  

### Example Usage
```typescript
import { Queue } from 'typescript-ds-lib';

const queue: Queue<number> = new Queue<number>();

queue.push(1);    // queue: [1]
queue.push(2);    // queue: [1,2]
queue.push(3);    // queue: [1,2,3]

console.log(queue.front());  // 1
console.log(queue.size());   // 3

queue.pop();                 // queue: [2,3]
console.log(queue.front());  // 2
```


# Red-Black Tree
A self-balancing binary search tree (Red-Black key-value Tree) implementation in TypeScript that maintains balance through color properties and rotation operations, ensuring O(log n) time complexity for basic operations. The red-black properties are restored after every insertion and removal, so the height of the tree stays at most 2·log2(n + 1) for any sequence of operations.

## Constructor
`constructor(comparator: Comparator<K> = (a: K, b: K) => a < b)` - Creates a new red-black tree with the given comparator.

## Methods
`insert(key: K, value: V)` - Inserts a new key-value pair into the tree, or updates the value if the key exists, while maintaining red-black properties. O(log n).  
`remove(key: K)` - Removes a key-value pair from the tree if it exists while maintaining red-black properties. O(log n).  
`forEach(callback: (key: K, value: V) => void)` - Executes a callback function for each key-value pair in the tree, in key order as defined by the comparator.  
`find(key: K)` - Returns the value associated with the given key, or `undefined` if the key is not found. O(log n).  
`min()` - Returns the minimum value stored in the tree.  
`max()` - Returns the maximum value stored in the tree.  
`isEmpty()` - Checks if the tree is empty.  
`clear()` - Removes all nodes from the tree.  
`size()` - Returns the total number of nodes in the tree.  
`equals(other: RedBlackTree<K, V>): boolean` - Checks if this red-black tree contains the same key-value pairs as another red-black tree, regardless of insertion order. Keys are compared with the comparator and values are compared deeply.  

### Example Usage
```typescript
import { RedBlackTree } from 'typescript-ds-lib';

const rbt: RedBlackTree<number, string> = new RedBlackTree<number, string>();

rbt.insert(10, "ten");
rbt.insert(5, "five");
rbt.insert(15, "fifteen");
rbt.insert(3, "three");
rbt.insert(7, "seven");

console.log(rbt.find(5));   // "five"
console.log(rbt.min());     // "three"
console.log(rbt.max());     // "fifteen"
console.log(rbt.size());    // 5

rbt.remove(5);
console.log(rbt.find(5));   // undefined
```


# Set
A set implementation in TypeScript that maintains a collection of unique elements, implemented as a binary search tree.

## Constructor
`constructor(comparator: Comparator<T> = (a: T, b: T) => a < b)` - Creates a new set with the given comparator.

## Methods
`insert(value: T)` - Adds a new element to the set if it doesn't already exist.  
`insertList(values: T[])` - Adds multiple elements to the set if they don't already exist.  
`remove(value: T)` - Removes an element from the set if it exists.  
`find(value: T)` - Checks if an element exists in the set.  
`has(value: T)` - Checks if an element exists in the set.  
`forEach(callback: (element: T) => void)` - Executes a callback function for each element in the set.  
`isEmpty()` - Checks if the set is empty.  
`clear()` - Removes all elements from the set. The comparator passed to the constructor is kept.  
`size()` - Returns the number of elements in the set.  
`equals(other: Set<T>): boolean` - Checks if this set contains the same elements as another set, regardless of insertion order. Elements are compared with the comparator.  

### Example Usage
```typescript
import { Set as OrderedSet } from 'typescript-ds-lib';

const set: OrderedSet<number> = new OrderedSet<number>();

set.insert(1);    // set: {1}
set.insert(2);    // set: {1,2}
set.insert(2);    // set: {1,2} (no duplicate added)
set.insert(3);    // set: {1,2,3}

console.log(set.has(2));   // true
console.log(set.size());   // 3

set.remove(2);             // set: {1,3}
console.log(set.has(2));   // false

// Iterate through elements
set.forEach(element => {
  console.log(element);    // Prints: 1, 3
});
```


# Stack
A stack implementation in TypeScript that follows the Last-In-First-Out (LIFO) principle, where elements are added and removed from the same end of the stack.

## Constructor
`constructor()` - Creates a new stack.

## Methods
`push(value: T)` - Adds an element to the top of the stack.  
`pop()` - Removes and returns the element from the top of the stack.  
`top()` - Returns the top element without removing it.  
`isEmpty()` - Checks if the stack is empty.  
`clear()` - Removes all elements from the stack.  
`size()` - Returns the number of elements in the stack.  
`equals(other: Stack<T>): boolean` - Checks if this stack is equal to another stack.  

### Example Usage
```typescript
import { Stack } from 'typescript-ds-lib';

const stack: Stack<number> = new Stack<number>();

stack.push(1);    // stack: [1]
stack.push(2);    // stack: [1,2]
stack.push(3);    // stack: [1,2,3]

console.log(stack.top());   // 3
console.log(stack.size());  // 3

stack.pop();              // stack: [1,2]
console.log(stack.top()); // 2
```


# Trie
A trie (prefix tree) implementation in TypeScript optimized for prefix-based lookups, key membership checks, and grouped retrieval by key prefix.

## Constructor
`constructor(options: TrieOptions<K, TToken> = {})` - Creates a new trie.

By default, string keys are tokenized by character.  
For non-string keys, provide:
- `tokenize: (key: K) => ReadonlyArray<TToken>`
- `detokenize: (tokens: ReadonlyArray<TToken>) => K`

## Methods
`insert(key: K, value: V)` - Inserts or updates a key-value pair in the trie.  
`find(key: K)` - Retrieves the value associated with the key, or undefined if not found.  
`has(key: K)` - Checks whether the key exists in the trie.  
`remove(key: K)` - Removes a key from the trie and returns true if it existed.  
`hasPrefix(prefix: K)` - Checks whether the trie contains at least one key with the given prefix.  
`valuesWithPrefix(prefix: K)` - Returns all values for keys matching the prefix.  
`entriesWithPrefix(prefix: K)` - Returns key-value entries for keys matching the prefix.  
`forEach(callback: (key: K, value: V) => void)` - Executes a callback for each key-value pair.  
`isEmpty()` - Checks if the trie is empty.  
`clear()` - Removes all entries from the trie.  
`size()` - Returns the number of key-value pairs in the trie.  
`equals(other: Trie<K, V, TToken>): boolean` - Checks if this trie is equal to another trie.  

### Example Usage
```typescript
import { Trie } from 'typescript-ds-lib';

const trie: Trie<string, number> = new Trie<string, number>();

trie.insert('app', 1);
trie.insert('apple', 2);
trie.insert('application', 3);

console.log(trie.find('apple'));           // 2
console.log(trie.has('app'));              // true
console.log(trie.hasPrefix('appl'));       // true
console.log(trie.valuesWithPrefix('app')); // [1, 2, 3]
```

### Example with Custom Tokenization
```typescript
import { Trie } from 'typescript-ds-lib';

const numericTrie = new Trie<number[], string, number>({
  tokenize: (key) => key,
  detokenize: (tokens) => [...tokens]
});

numericTrie.insert([1, 2, 3], 'alpha');
numericTrie.insert([1, 2, 4], 'beta');

console.log(numericTrie.hasPrefix([1, 2])); // true
console.log(numericTrie.find([1, 2, 4]));   // "beta"
```


# Matrix
A matrix implementation in TypeScript that provides operations for matrix manipulation, such as addition, multiplication, and transposition.

## Constructor
`constructor(rows: number, cols: number)` - Creates a new matrix with the specified number of rows and columns, initialized with undefined.

## Methods
`get(row: number, col: number): T | undefined` - Returns the element at the specified row and column, or undefined if out of bounds.  
`set(row: number, col: number, value: T): void` - Sets the element at the specified row and column to the given value. Ignores if out of bounds.  
`add(matrix: Matrix<T>): Matrix<T>` - Adds another matrix to this matrix and returns the result. Matrices must have same dimensions.  
`multiply(matrix: Matrix<T>): Matrix<T>` - Multiplies this matrix by another matrix and returns the result. Number of columns in first matrix must equal rows in second.  
`transpose(): Matrix<T>` - Returns a new matrix that is the transpose of this matrix (rows become columns and vice versa).  
`fill(value: T): void` - Fills the entire matrix with the given value.  
`clone(): Matrix<T>` - Returns a deep copy of the matrix with all values copied.  
`toArray(): T[][]` - Returns a copy of the internal 2D array representation.  
`getRow(row: number): T[]` - Returns a copy of the specified row as an array. Returns empty array if invalid row.  
`getColumn(col: number): T[]` - Returns a copy of the specified column as an array. Returns empty array if invalid column.  
`setRow(row: number, values: T[]): void` - Sets the specified row to the given array. Values array length must match columns.  
`setColumn(col: number, values: T[]): void` - Sets the specified column to the given array. Values array length must match rows.  
`resize(rows: number, cols: number): void` - Resizes the matrix to new dimensions, preserving existing values where possible.  
`map(fn: (value: T, row: number, col: number) => T): Matrix<T>` - Returns a new matrix with the function applied to each element.  
`forEach(fn: (value: T, row: number, col: number) => void): void` - Executes the function for each element in the matrix.  
`swapRows(row1: number, row2: number): void` - Swaps the positions of two rows in the matrix.  
`swapColumns(col1: number, col2: number): void` - Swaps the positions of two columns in the matrix.  
`submatrix(startRow: number, startCol: number, endRow: number, endCol: number): Matrix<T>` - Extracts a submatrix from the given bounds (inclusive). Throws an `Invalid submatrix bounds` error if a corner is outside the matrix or the end row or column comes before the start.  
`insertMatrix(other: Matrix<T>, startRow: number, startCol: number): void` - Inserts another matrix into this matrix at the specified position.  
`getDiagonal(): T[]` - Returns the diagonal elements of the matrix as an array.  
`setDiagonal(values: T[]): void` - Sets the diagonal elements of the matrix from the given array.  
`trace(): T` - Calculates and returns the sum of diagonal elements.  
`isSquare(): boolean` - Checks if the matrix has equal number of rows and columns.  
`isSymmetric(): boolean` - Checks if the matrix is symmetric (equal to its transpose).  
`scalarMultiply(scalar: number): Matrix<T>` - Multiplies each element in the matrix by a scalar value.  
`subtract(other: Matrix<T>): Matrix<T>` - Subtracts another matrix from this matrix and returns the result.  
`equals(other: Matrix<T>): boolean` - Checks if this matrix is equal to another matrix. Returns false if the other value is null, undefined or not a matrix.  
`isEmpty(): boolean` - Checks if the matrix is empty.  
`clear(): void` - Resets all elements in the matrix to undefined.  
`size(): number` - Returns the total number of elements in the matrix (rows * columns).  

### Example Usage
```typescript
import { Matrix } from 'typescript-ds-lib';

const matrix: Matrix<number> = new Matrix<number>(3, 3, 0);

matrix.set(0, 0, 1);
matrix.set(1, 1, 2);
matrix.set(2, 2, 3);

console.log(matrix.get(1, 1));  // 2
console.log(matrix.size());     // { rows: 3, cols: 3 }

const transposed = matrix.transpose();
console.log(transposed.get(0, 0));  // 1
```



# Binary Search
A binary search implementation in TypeScript that performs a binary search on a sorted array to locate a target element.

## Function Signature
`binarySearch<T>(arr: T[], target: T, compare?: (a: T, b: T) => number): number`

## Returns
The index of the target element if it is found in the array; otherwise, returns `-1`.

## Example Usage
```typescript
import { binarySearch } from 'typescript-ds-lib';

const arr = [1, 3, 5, 7, 9];
console.log(binarySearch(arr, 5)); // 2

// With custom comparator for descending order
const descArr = [9, 7, 5, 3, 1];
const compareDesc = (a: number, b: number) => b - a;
console.log(binarySearch(descArr, 5, compareDesc)); // 2

// With custom objects
interface Person { name: string; age: number; }
const people: Person[] = [
  { name: 'Alice', age: 20 },
  { name: 'Bob', age: 25 },
  { name: 'Charlie', age: 30 },
];
const personCompare = (a: Person, b: Person) => a.age - b.age;
console.log(binarySearch(people, { name: 'Unknown', age: 25 }, personCompare)); // 1
```


# Levenshtein Distance
A Levenshtein distance implementation in TypeScript that calculates the minimum number of single-character edits (insertions, deletions, or substitutions) required to transform one string into another.

## Function Signature
`levenshteinDistance(str1: string, str2: string): number`

## Returns
The Levenshtein distance between the two strings (a non-negative integer). A distance of 0 means the strings are identical.

## Example Usage
```typescript
import { levenshteinDistance } from 'typescript-ds-lib';

// Example 1: Transforming "kitten" to "sitting"
// Operations: k→s (substitution), e→i (substitution), add g (insertion)
console.log(levenshteinDistance('kitten', 'sitting')); // 3

// Example 2: Identical strings have distance 0
console.log(levenshteinDistance('hello', 'hello')); // 0

// Example 3: Empty string to non-empty string
console.log(levenshteinDistance('', 'abc')); // 3 (3 insertions needed)

// Example 4: Non-empty string to empty string
console.log(levenshteinDistance('abc', '')); // 3 (3 deletions needed)

// Example 5: Common use case - spell checking or fuzzy matching
const userInput = 'helo';
const correctWord = 'hello';
const distance = levenshteinDistance(userInput, correctWord);
console.log(distance); // 1 (one insertion: 'l')

// Example 6: Finding similar words
const words = ['cat', 'dog', 'bat', 'rat', 'hat'];
const target = 'cat';
words.forEach(word => {
  const dist = levenshteinDistance(target, word);
  console.log(`${word}: ${dist}`); 
  // cat: 0, dog: 3, bat: 1, rat: 1, hat: 1
});

// Example 7: DNA sequence comparison
const seq1 = 'ACGTACGT';
const seq2 = 'ACGTACGG';
console.log(levenshteinDistance(seq1, seq2)); // 1 (one substitution: T→G)
```


# Longest Common Subsequence
A longest common subsequence (LCS) implementation in TypeScript. An LCS is a longest sequence of characters that appears in both strings in the same order, not necessarily contiguously.

This is a different question from Levenshtein distance: Levenshtein counts edits, LCS measures what the two strings share.

## Function Signatures
`longestCommonSubsequenceLength(str1: string, str2: string): number`  
`longestCommonSubsequence(str1: string, str2: string): string`

## Returns
`longestCommonSubsequenceLength` returns the length of a longest common subsequence.  
`longestCommonSubsequence` returns one such subsequence (an empty string if the inputs share no characters). When several subsequences have the same maximum length, one of them is returned.

## Example Usage
```typescript
import { longestCommonSubsequence, longestCommonSubsequenceLength } from 'typescript-ds-lib';

console.log(longestCommonSubsequenceLength('ABCDGH', 'AEDFHR'));   // 3
console.log(longestCommonSubsequence('ABCDGH', 'AEDFHR'));         // "ADH"

console.log(longestCommonSubsequenceLength('AGGTAB', 'GXTXAYB'));  // 4
console.log(longestCommonSubsequence('AGGTAB', 'GXTXAYB'));        // "GTAB"

console.log(longestCommonSubsequence('abcde', 'ace'));             // "ace"
console.log(longestCommonSubsequence('hello', 'hello'));           // "hello"
console.log(longestCommonSubsequence('', 'abc'));                  // ""
```


# Jaro–Winkler Similarity
A Jaro–Winkler similarity implementation in TypeScript for fuzzy matching of names and other short strings. Unlike Levenshtein distance, a higher score means the strings are more similar.

The score starts from Jaro similarity (matching characters within a window, penalized for transpositions), then adds a bonus when the strings share a common prefix of up to 4 characters. The prefix bonus is applied only when the Jaro score is at least 0.7.

JavaScript has no built-in equivalent.

## Function Signature
`jaroWinklerSimilarity(str1: string, str2: string, prefixScale?: number): number`

`prefixScale` defaults to `0.1`. Values are clamped to `[0, 0.25]` so the result cannot exceed 1. Pass `0` to get plain Jaro similarity.

## Returns
A similarity score in `[0, 1]`. `1` means the strings are identical.

## Example Usage
```typescript
import { jaroWinklerSimilarity } from 'typescript-ds-lib';

console.log(jaroWinklerSimilarity('MARTHA', 'MARHTA')); // ~0.961
console.log(jaroWinklerSimilarity('DWAYNE', 'DUANE'));   // ~0.840
console.log(jaroWinklerSimilarity('hello', 'hello'));    // 1
console.log(jaroWinklerSimilarity('', 'abc'));           // 0

// Rank "did you mean?" suggestions
const query = 'Jonathon';
const names = ['Jonathan', 'Michael', 'John'];
names
  .map((name) => ({ name, score: jaroWinklerSimilarity(query, name) }))
  .sort((a, b) => b.score - a.score);
```


# Shuffle
A shuffle implementation in TypeScript that shuffles an array using the Fisher-Yates shuffle algorithm.
Note that it shuffles the array in-place.

## Function Signature
`shuffle<T>(array: T[]): void`

## Example Usage
```typescript
import { shuffle } from 'typescript-ds-lib';

const arr = [1, 2, 3, 4, 5];
shuffle(arr);
console.log(arr); // [3, 1, 5, 2, 4] (random order)