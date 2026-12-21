/**
 * Week 3 - Key-Value Store with Single-Level Transactions (starter)
 *
 * Start from your Week 2 solution: copy your set/get/delete/count code in,
 * then make it transaction-aware and add begin/commit/rollback.
 * Read The Problem Statement.pdf first.
 * Run the tests against your code with:   node tests.js starter
 */

class KVStore {
  constructor() {
    // TODO: your Week 2 data structures, plus a way to remember changes.
  }

  // ---------- Week 2 operations ----------

  /** Store value under key. Returns nothing. */
  set(key, value) {
    throw new Error("Not implemented");
  }

  /** Return the current value of key (including uncommitted changes), or null. */
  get(key) {
    throw new Error("Not implemented");
  }

  /** Remove key. Return true if it existed, false otherwise. */
  delete(key) {
    throw new Error("Not implemented");
  }

  /** Return how many keys currently hold exactly this value. */
  count(value) {
    throw new Error("Not implemented");
  }

  // ---------- Week 3 operations ----------

  /** Open a transaction. Return true, or false if one is already open. */
  begin() {
    throw new Error("Not implemented");
  }

  /** Keep every change since begin(). Return true, or false if no transaction is open. */
  commit() {
    throw new Error("Not implemented");
  }

  /** Undo every change since begin(). Return true, or false if no transaction is open. */
  rollback() {
    throw new Error("Not implemented");
  }
}

module.exports = { KVStore };
