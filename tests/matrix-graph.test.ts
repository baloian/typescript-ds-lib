import { MatrixGraph } from '../data-structures/graph/matrix-graph';
import { LinkedListGraph } from '../data-structures/graph/linked-list-graph';
import { BaseGraph } from '../data-structures/graph/base';

describe('MatrixGraph', () => {
  let graph: MatrixGraph<string>;

  beforeEach(() => {
    graph = new MatrixGraph<string>();
  });

  describe('vertex operations', () => {
    it('should start empty', () => {
      expect(graph.isEmpty()).toBe(true);
      expect(graph.size()).toBe(0);
      expect(graph.vertexCount()).toBe(0);
      expect(graph.edgeCount()).toBe(0);
      expect(graph.getVertices()).toEqual([]);
    });

    it('should add vertices correctly', () => {
      graph.addVertex('A');
      graph.addVertex('B');
      expect(graph.getVertices()).toEqual(['A', 'B']);
      expect(graph.hasVertex('A')).toBe(true);
      expect(graph.hasVertex('C')).toBe(false);
      expect(graph.vertexCount()).toBe(2);
      expect(graph.size()).toBe(2);
      expect(graph.isEmpty()).toBe(false);
    });

    it('should not add duplicate vertices', () => {
      graph.addVertex('A');
      graph.addVertex('A');
      expect(graph.vertexCount()).toBe(1);
    });

    it('should remove vertices correctly', () => {
      graph.addVertex('A');
      graph.addVertex('B');
      graph.removeVertex('A');
      expect(graph.getVertices()).toEqual(['B']);
      expect(graph.hasVertex('A')).toBe(false);
      expect(graph.vertexCount()).toBe(1);
    });

    it('should ignore removal of a non-existent vertex', () => {
      graph.addEdge('A', 'B', 2);
      graph.removeVertex('Z');
      expect(graph.vertexCount()).toBe(2);
      expect(graph.getEdgeWeight('A', 'B')).toBe(2);
    });
  });

  describe('edge operations', () => {
    it('should add edges with a weight', () => {
      graph.addEdge('A', 'B', 5);
      expect(graph.hasEdge('A', 'B')).toBe(true);
      expect(graph.getEdgeWeight('A', 'B')).toBe(5);
    });

    it('should use a default weight of 1', () => {
      graph.addEdge('A', 'B');
      expect(graph.getEdgeWeight('A', 'B')).toBe(1);
    });

    it('should add vertices automatically when adding edges', () => {
      graph.addEdge('A', 'B');
      expect(graph.hasVertex('A')).toBe(true);
      expect(graph.hasVertex('B')).toBe(true);
    });

    it('should treat edges as directed', () => {
      graph.addEdge('A', 'B', 5);
      expect(graph.hasEdge('B', 'A')).toBe(false);
      expect(graph.getEdgeWeight('B', 'A')).toBeUndefined();
    });

    it('should not add self-loops', () => {
      graph.addEdge('A', 'A', 5);
      expect(graph.hasVertex('A')).toBe(true);
      expect(graph.hasEdge('A', 'A')).toBe(false);
      expect(graph.edgeCount()).toBe(0);
    });

    it('should update edge weight when adding an existing edge', () => {
      graph.addEdge('A', 'B', 5);
      graph.addEdge('A', 'B', 10);
      expect(graph.getEdgeWeight('A', 'B')).toBe(10);
      expect(graph.edgeCount()).toBe(1);
    });

    it('should remove edges correctly', () => {
      graph.addEdge('A', 'B', 5);
      graph.addEdge('B', 'A', 6);
      graph.removeEdge('A', 'B');
      expect(graph.hasEdge('A', 'B')).toBe(false);
      expect(graph.getEdgeWeight('B', 'A')).toBe(6);
      expect(graph.edgeCount()).toBe(1);
    });

    it('should handle non-existent edges and vertices', () => {
      graph.addVertex('A');
      graph.addVertex('B');
      expect(graph.hasEdge('A', 'B')).toBe(false);
      expect(graph.getEdgeWeight('A', 'B')).toBeUndefined();
      expect(graph.hasEdge('A', 'Z')).toBe(false);
      expect(graph.getEdgeWeight('Z', 'A')).toBeUndefined();
      expect(() => graph.removeEdge('A', 'Z')).not.toThrow();
    });

    it('should count edges', () => {
      graph.addEdge('A', 'B');
      graph.addEdge('A', 'C');
      graph.addEdge('C', 'A');
      expect(graph.edgeCount()).toBe(3);
    });
  });

  describe('neighbor operations', () => {
    it('should return correct neighbors', () => {
      graph.addEdge('A', 'B');
      graph.addEdge('A', 'C');
      graph.addEdge('B', 'C');
      expect(graph.getNeighbors('A')).toEqual(['B', 'C']);
      expect(graph.getNeighbors('B')).toEqual(['C']);
    });

    it('should return an empty array for a vertex with no neighbors', () => {
      graph.addVertex('A');
      expect(graph.getNeighbors('A')).toEqual([]);
    });

    it('should return an empty array for a non-existent vertex', () => {
      expect(graph.getNeighbors('Z')).toEqual([]);
    });
  });

  describe('removing vertices with edges', () => {
    it('should remove incoming and outgoing edges of the removed vertex', () => {
      graph.addEdge('A', 'B', 1);
      graph.addEdge('B', 'C', 2);
      graph.addEdge('C', 'B', 3);
      graph.addEdge('A', 'C', 4);
      graph.removeVertex('B');
      expect(graph.edgeCount()).toBe(1);
      expect(graph.getEdgeWeight('A', 'C')).toBe(4);
      expect(graph.getNeighbors('A')).toEqual(['C']);
      expect(graph.getNeighbors('C')).toEqual([]);
    });

    it('should keep the edges of the remaining vertices intact', () => {
      graph.addEdge('A', 'B', 1);
      graph.addEdge('B', 'C', 2);
      graph.addEdge('C', 'D', 3);
      graph.addEdge('D', 'B', 4);
      graph.removeVertex('A');
      expect(graph.getEdgeWeight('B', 'C')).toBe(2);
      expect(graph.getEdgeWeight('C', 'D')).toBe(3);
      expect(graph.getEdgeWeight('D', 'B')).toBe(4);
      expect(graph.getNeighbors('D')).toEqual(['B']);
      expect(graph.edgeCount()).toBe(3);
    });
  });

  describe('clear', () => {
    it('should remove all vertices and edges', () => {
      graph.addEdge('A', 'B');
      graph.addEdge('B', 'C');
      graph.clear();
      expect(graph.isEmpty()).toBe(true);
      expect(graph.vertexCount()).toBe(0);
      expect(graph.edgeCount()).toBe(0);
      expect(graph.hasVertex('A')).toBe(false);
    });

    it('should be usable after being cleared', () => {
      graph.addEdge('A', 'B', 1);
      graph.clear();
      graph.addEdge('C', 'D', 7);
      expect(graph.getVertices()).toEqual(['C', 'D']);
      expect(graph.getEdgeWeight('C', 'D')).toBe(7);
      expect(graph.edgeCount()).toBe(1);
    });
  });

  describe('equals', () => {
    it('should be equal to a graph with the same vertices and edges', () => {
      const other = new MatrixGraph<string>();
      graph.addEdge('A', 'B', 1);
      graph.addEdge('B', 'C', 2);
      other.addEdge('B', 'C', 2);
      other.addEdge('A', 'B', 1);
      expect(graph.equals(other)).toBe(true);
      expect(other.equals(graph)).toBe(true);
    });

    it('should not be equal when edge weights differ', () => {
      const other = new MatrixGraph<string>();
      graph.addEdge('A', 'B', 1);
      other.addEdge('A', 'B', 2);
      expect(graph.equals(other)).toBe(false);
    });

    it('should not be equal when edges differ', () => {
      const other = new MatrixGraph<string>();
      graph.addEdge('A', 'B');
      other.addEdge('B', 'A');
      expect(graph.equals(other)).toBe(false);
    });

    it('should not be equal when vertices differ', () => {
      const other = new MatrixGraph<string>();
      graph.addVertex('A');
      other.addVertex('B');
      expect(graph.equals(other)).toBe(false);
    });

    it('should not be equal to null or undefined', () => {
      expect(graph.equals(null as any)).toBe(false);
      expect(graph.equals(undefined as any)).toBe(false);
    });
  });
});

describe.each([
  ['MatrixGraph', () => new MatrixGraph<string>()],
  ['LinkedListGraph', () => new LinkedListGraph<string>()]
])('%s after removing vertices', (_name: string, createGraph: () => BaseGraph<string>) => {
  let graph: BaseGraph<string>;

  beforeEach(() => {
    graph = createGraph();
  });

  it('should keep edges of a vertex added after a removal', () => {
    ['A', 'B', 'C'].forEach((v) => graph.addVertex(v));
    graph.removeVertex('A');
    graph.addVertex('D');
    graph.addEdge('D', 'B', 3);
    expect(graph.hasEdge('D', 'B')).toBe(true);
    expect(graph.getEdgeWeight('D', 'B')).toBe(3);
    expect(graph.getNeighbors('D')).toEqual(['B']);
    expect(graph.edgeCount()).toBe(1);
  });

  it('should keep edges between vertices that follow the removed one', () => {
    ['A', 'B', 'C'].forEach((v) => graph.addVertex(v));
    graph.addEdge('B', 'C', 5);
    graph.addVertex('A');
    graph.removeVertex('B');
    graph.addEdge('C', 'A', 7);
    expect(graph.getEdgeWeight('C', 'A')).toBe(7);
    expect(graph.hasEdge('C', 'A')).toBe(true);
    expect(graph.edgeCount()).toBe(1);
  });

  it('should stay consistent over several removals and additions in a row', () => {
    graph.addEdge('A', 'B', 1);
    graph.addEdge('B', 'C', 2);
    graph.addEdge('C', 'D', 3);
    graph.addEdge('D', 'E', 4);
    graph.addEdge('E', 'A', 5);

    graph.removeVertex('B');
    graph.removeVertex('D');
    graph.addEdge('F', 'C', 6);
    graph.addEdge('C', 'G', 7);
    graph.removeVertex('A');
    graph.addEdge('G', 'E', 8);
    graph.addEdge('E', 'F', 9);

    expect([...graph.getVertices()].sort()).toEqual(['C', 'E', 'F', 'G']);
    expect(graph.edgeCount()).toBe(4);
    expect(graph.getEdgeWeight('F', 'C')).toBe(6);
    expect(graph.getEdgeWeight('C', 'G')).toBe(7);
    expect(graph.getEdgeWeight('G', 'E')).toBe(8);
    expect(graph.getEdgeWeight('E', 'F')).toBe(9);
    expect(graph.getEdgeWeight('E', 'A')).toBeUndefined();
    expect(graph.getNeighbors('C')).toEqual(['G']);
    expect(graph.getNeighbors('E')).toEqual(['F']);
    expect(graph.getNeighbors('F')).toEqual(['C']);
    expect(graph.getNeighbors('G')).toEqual(['E']);
  });

  it('should match a reference model over random operations', () => {
    // Deterministic linear congruential generator, so failures are reproducible.
    let seed = 42;
    const random = (): number => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    const labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const pick = (): string => labels[Math.floor(random() * labels.length)];

    // Reference model: vertex -> (neighbor -> weight).
    const model = new globalThis.Map<string, globalThis.Map<string, number>>();
    const ensureVertex = (v: string): void => {
      if (!model.has(v)) model.set(v, new globalThis.Map());
    };

    for (let step = 1; step <= 1000; step++) {
      const action = random();
      const from = pick();
      const to = pick();
      if (action < 0.2) {
        graph.addVertex(from);
        ensureVertex(from);
      } else if (action < 0.4) {
        graph.removeVertex(from);
        model.delete(from);
        model.forEach((edges) => edges.delete(from));
      } else if (action < 0.8) {
        graph.addEdge(from, to, step);
        ensureVertex(from);
        ensureVertex(to);
        if (from !== to) model.get(from)!.set(to, step);
      } else {
        graph.removeEdge(from, to);
        model.get(from)?.delete(to);
      }

      expect(graph.vertexCount()).toBe(model.size);
      let expectedEdges = 0;
      model.forEach((edges) => (expectedEdges += edges.size));
      expect(graph.edgeCount()).toBe(expectedEdges);
      for (const a of labels) {
        expect(graph.hasVertex(a)).toBe(model.has(a));
        const expectedNeighbors = [...(model.get(a)?.keys() ?? [])].sort();
        expect([...graph.getNeighbors(a)].sort()).toEqual(expectedNeighbors);
        for (const b of labels) {
          expect(graph.getEdgeWeight(a, b)).toBe(model.get(a)?.get(b));
          expect(graph.hasEdge(a, b)).toBe(model.get(a)?.has(b) ?? false);
        }
      }
    }
  });
});

describe('MatrixGraph and LinkedListGraph', () => {
  it('should be equal after the same sequence of removals and additions', () => {
    const matrixGraph = new MatrixGraph<string>();
    const listGraph = new LinkedListGraph<string>();
    for (const graph of [matrixGraph, listGraph]) {
      graph.addEdge('A', 'B', 1);
      graph.addEdge('B', 'C', 2);
      graph.addEdge('C', 'A', 3);
      graph.removeVertex('A');
      graph.addEdge('D', 'B', 4);
      graph.addEdge('C', 'D', 5);
    }
    expect(matrixGraph.equals(listGraph)).toBe(true);
    expect(listGraph.equals(matrixGraph)).toBe(true);
  });
});
