import { Deque } from '../data-structures/deque';

describe('Deque', () => {
  let deque: Deque<number>;

  beforeEach(() => {
    deque = new Deque<number>();
  });

  test('should create empty deque', () => {
    expect(deque.isEmpty()).toBe(true);
    expect(deque.size()).toBe(0);
  });

  test('should push elements to front', () => {
    deque.pushFront(1);
    deque.pushFront(2);
    expect(deque.size()).toBe(2);
    expect(deque.front()).toBe(2);
    expect(deque.back()).toBe(1);
  });

  test('should push elements to back', () => {
    deque.pushBack(1);
    deque.pushBack(2);
    expect(deque.size()).toBe(2);
    expect(deque.front()).toBe(1);
    expect(deque.back()).toBe(2);
  });

  test('should pop elements from front', () => {
    deque.pushBack(1);
    deque.pushBack(2);
    expect(deque.popFront()).toBe(1);
    expect(deque.size()).toBe(1);
    expect(deque.popFront()).toBe(2);
    expect(deque.isEmpty()).toBe(true);
  });

  test('should pop elements from back', () => {
    deque.pushBack(1);
    deque.pushBack(2);
    expect(deque.popBack()).toBe(2);
    expect(deque.size()).toBe(1);
    expect(deque.popBack()).toBe(1);
    expect(deque.isEmpty()).toBe(true);
  });

  test('should return undefined when popping empty deque', () => {
    expect(deque.popFront()).toBeUndefined();
    expect(deque.popBack()).toBeUndefined();
  });

  test('should return front and back elements without removing them', () => {
    deque.pushBack(1);
    deque.pushBack(2);
    expect(deque.front()).toBe(1);
    expect(deque.back()).toBe(2);
    expect(deque.size()).toBe(2);
  });

  test('should return undefined when checking front/back of empty deque', () => {
    expect(deque.front()).toBeUndefined();
    expect(deque.back()).toBeUndefined();
  });

  test('should clear all elements from deque', () => {
    deque.pushBack(1);
    deque.pushBack(2);
    deque.pushBack(3);
    deque.clear();
    expect(deque.isEmpty()).toBe(true);
    expect(deque.size()).toBe(0);
  });

  test('should correctly report size', () => {
    expect(deque.size()).toBe(0);
    deque.pushBack(1);
    expect(deque.size()).toBe(1);
    deque.pushFront(2);
    expect(deque.size()).toBe(2);
    deque.popBack();
    expect(deque.size()).toBe(1);
    deque.popFront();
    expect(deque.size()).toBe(0);
  });

  describe('Equals Operations', () => {
    test('should consider empty deques equal', () => {
      const deque1 = new Deque<number>();
      const deque2 = new Deque<number>();
      expect(deque1.equals(deque2)).toBe(true);
    });

    test('should consider identical deques equal', () => {
      const deque1 = new Deque<number>();
      const deque2 = new Deque<number>();

      [1, 2, 3].forEach((val) => {
        deque1.pushBack(val);
        deque2.pushBack(val);
      });

      expect(deque1.equals(deque2)).toBe(true);
    });

    test('should consider deques with different values unequal', () => {
      const deque1 = new Deque<number>();
      const deque2 = new Deque<number>();

      deque1.pushBack(1);
      deque1.pushBack(2);
      deque1.pushBack(3);

      deque2.pushBack(1);
      deque2.pushBack(2);
      deque2.pushBack(4);

      expect(deque1.equals(deque2)).toBe(false);
    });

    test('should consider deques with different sizes unequal', () => {
      const deque1 = new Deque<number>();
      const deque2 = new Deque<number>();

      deque1.pushBack(1);
      deque1.pushBack(2);

      deque2.pushBack(1);
      deque2.pushBack(2);
      deque2.pushBack(3);

      expect(deque1.equals(deque2)).toBe(false);
    });

    test('should work with complex data types', () => {
      const deque1 = new Deque<string>();
      const deque2 = new Deque<string>();

      ['cat', 'dog', 'elephant'].forEach((val) => {
        deque1.pushBack(val);
        deque2.pushBack(val);
      });

      expect(deque1.equals(deque2)).toBe(true);

      deque2.popBack();
      deque2.pushBack('lion');
      expect(deque1.equals(deque2)).toBe(false);
    });
  });

  describe('Large and mixed workloads', () => {
    test('should push and pop 100,000 elements at the back', () => {
      const n = 100000;
      for (let i = 0; i < n; i++) {
        deque.pushBack(i);
      }
      expect(deque.size()).toBe(n);
      expect(deque.front()).toBe(0);
      expect(deque.back()).toBe(n - 1);

      for (let i = n - 1; i >= 0; i--) {
        expect(deque.popBack()).toBe(i);
      }
      expect(deque.size()).toBe(0);
      expect(deque.isEmpty()).toBe(true);
      expect(deque.popBack()).toBeUndefined();
      expect(deque.back()).toBeUndefined();
    });

    test('should match an array model over random operations at both ends', () => {
      // Deterministic linear congruential generator, so failures are reproducible.
      let seed = 42;
      const random = (): number => {
        seed = (seed * 1103515245 + 12345) % 2147483648;
        return seed / 2147483648;
      };

      const model: number[] = [];
      for (let i = 0; i < 5000; i++) {
        const action = random();
        if (action < 0.3) {
          deque.pushBack(i);
          model.push(i);
        } else if (action < 0.6) {
          deque.pushFront(i);
          model.unshift(i);
        } else if (action < 0.8) {
          expect(deque.popBack()).toBe(model.pop());
        } else {
          expect(deque.popFront()).toBe(model.shift());
        }
        expect(deque.size()).toBe(model.length);
        expect(deque.front()).toBe(model[0]);
        expect(deque.back()).toBe(model[model.length - 1]);
      }

      const other = new Deque<number>();
      model.forEach((value) => other.pushBack(value));
      expect(deque.equals(other)).toBe(true);
    });
  });
});
