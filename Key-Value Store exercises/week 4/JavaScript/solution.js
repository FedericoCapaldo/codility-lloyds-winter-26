/**
 * Week 4 - Key-Value Store with Nested Transactions (reference solution)
 *
 * Week 3 had ONE undo log. Week 4 keeps a STACK of undo logs, one per open transaction:
 *
 *   begin()     push a new empty log
 *   any change  record [key, existed?, old value] in the TOP log only
 *   rollback()  pop the top log and replay it backwards -> undoes only the innermost transaction
 *   commit()    clear the whole stack -> every open transaction becomes permanent
 *
 * Why this is correct: when the inner log is replayed, the store returns to its exact
 * state at the inner begin(). The outer log never saw the inner changes, so it
 * stays valid for a later outer rollback().
 *
 * Defensive rules:
 *   - commit/rollback with nothing open return false and change nothing.
 *   - Only _write and _remove touch the Maps, so COUNT can never drift.
 *
 * Complexity (average):
 *   set, get, delete, count, begin, commit   O(1)
 *   rollback                                 O(k), k = changes made in the innermost transaction
 */

class KVStore {
  constructor() {
    this.data = new Map();
    this.valueCounts = new Map();
    this.undoStack = []; // one array (undo log) per open transaction
  }

  // ---------- Week 2 operations, transaction-aware ----------

  set(key, value) {
    this._record(key);
    this._write(key, value);
  }

  get(key) {
    return this.data.has(key) ? this.data.get(key) : null;
  }

  delete(key) {
    if (!this.data.has(key)) {
      return false;
    }
    this._record(key);
    this._remove(key);
    return true;
  }

  count(value) {
    return this.valueCounts.get(value) ?? 0;
  }

  // ---------- transactions ----------

  begin() {
    this.undoStack.push([]);
    return true; // nesting is allowed, so begin always succeeds
  }

  commit() {
    if (this.undoStack.length === 0) {
      return false;
    }
    this.undoStack = []; // every open level becomes permanent
    return true;
  }

  rollback() {
    if (this.undoStack.length === 0) {
      return false;
    }
    const undoLog = this.undoStack.pop(); // innermost transaction only
    for (let i = undoLog.length - 1; i >= 0; i--) {
      const [key, existed, oldValue] = undoLog[i];
      if (existed) {
        this._write(key, oldValue); // put the old value back
      } else {
        this._remove(key);          // key was new, so remove it
      }
    }
    return true;
  }

  // ---------- helpers ----------

  _record(key) {
    if (this.undoStack.length > 0) {
      const top = this.undoStack[this.undoStack.length - 1];
      const existed = this.data.has(key);
      top.push([key, existed, this.data.get(key)]);
    }
  }

  _write(key, value) {
    if (this.data.has(key)) {
      this._decrement(this.data.get(key));
    }
    this.data.set(key, value);
    this.valueCounts.set(value, (this.valueCounts.get(value) ?? 0) + 1);
  }

  _remove(key) {
    this._decrement(this.data.get(key));
    this.data.delete(key);
  }

  _decrement(value) {
    const remaining = this.valueCounts.get(value) - 1;
    if (remaining === 0) {
      this.valueCounts.delete(value);
    } else {
      this.valueCounts.set(value, remaining);
    }
  }
}

module.exports = { KVStore };