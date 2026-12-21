/**
 * Week 2 - Basic Key-Value Store (reference solution)
 *
 * Two Maps work together:
 *   data         key   -> value          answers GET in O(1)
 *   valueCounts  value -> how many keys  answers COUNT in O(1)
 *
 * Every write keeps both Maps in sync, so no operation
 * ever has to scan the whole store.
 *
 * Complexity (average): set O(1), get O(1), delete O(1), count O(1)
 * Space: O(n) for n keys
 */

class KVStore {
  constructor() {
    this.data = new Map();
    this.valueCounts = new Map();
  }

  set(key, value) {
    // Overwriting: the old value loses one holder before the new one gains one.
    if (this.data.has(key)) {
      this._decrement(this.data.get(key));
    }
    this.data.set(key, value);
    this.valueCounts.set(value, (this.valueCounts.get(value) ?? 0) + 1);
  }

  get(key) {
    // Use has(), not "|| null": a stored value of 0 or "" is falsy but real.
    return this.data.has(key) ? this.data.get(key) : null;
  }

  delete(key) {
    if (!this.data.has(key)) {
      return false;
    }
    this._decrement(this.data.get(key));
    this.data.delete(key);
    return true;
  }

  count(value) {
    return this.valueCounts.get(value) ?? 0;
  }

  _decrement(value) {
    const remaining = this.valueCounts.get(value) - 1;
    // Drop values nobody holds any more, so the counter map does not grow forever.
    if (remaining === 0) {
      this.valueCounts.delete(value);
    } else {
      this.valueCounts.set(value, remaining);
    }
  }
}

module.exports = { KVStore };
