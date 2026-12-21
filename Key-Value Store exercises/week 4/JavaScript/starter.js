/**
 * Week 4 - Key-Value Store with Nested Transactions (starter)
 *
 * Start from your Week 3 solution. The main change: transactions can now be
 * opened inside other transactions. Read The Problem Statement first.
 * Run the tests against your code with:   node tests.js starter
 */

class KVStore {
  constructor() {
    // TODO: your Week 2 data structures, plus a way to remember changes
    //       for EACH open transaction separately.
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

  // ---------- transactions ----------

  /** Open a transaction, possibly inside another one. Always returns true. */
  begin() {
    throw new Error("Not implemented");
  }

  /** Make ALL open transactions permanent. Return true, or false if none are open. */
  commit() {
    throw new Error("Not implemented");
  }

  /** Undo only the INNERMOST open transaction. Return true, or false if none are open. */
  rollback() {
    throw new Error("Not implemented");
  }
}

module.exports = { KVStore };
