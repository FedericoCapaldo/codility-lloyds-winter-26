/**
 * Week 3 - Key-Value Store with Single-Level Transactions (reference solution)
 *
 * Builds on Week 2 (two Maps for O(1) GET and COUNT) and adds an UNDO LOG:
 *
 *   Before every change made inside a transaction, write down
 *   [key, value the key had BEFORE the change].
 *
 *   ROLLBACK -> replay the log backwards, putting each old value back.
 *   COMMIT   -> throw the log away; the changes are already in the store.
 *
 * All writes, including the ones ROLLBACK makes, go through _write and _remove.
 * Those two helpers are the only code that touches the Maps, so COUNT
 * stays correct no matter how a value changed.
 *
 * Complexity (average):
 *   set, get, delete, count, begin, commit   O(1)
 *   rollback                                 O(k), k = changes made in the transaction
 */


class KVStore {
  constructor() {
    this.data = new Map();
    this.valueCounts = new Map();
    this.undoLog = null; // null = no open transaction; an array = transaction open
  }

  // ---------- Week 2 operations, now transaction-aware ----------

  set(key, value) {
    this._record(key);
    this._write(key, value);
  }

  get(key) {
    return this.data.has(key) ? this.data.get(key) : null;
  }

  delete(key) {
    if (!this.data.has(key)) {
      return false; // nothing changes, so nothing to record
    }
    this._record(key);
    this._remove(key);
    return true;
  }

  count(value) {
    return this.valueCounts.get(value) ?? 0;
  }

  // ---------- Week 3 operations ----------

  begin() {
    if (this.undoLog !== null) {
      return false; // single-level: a transaction is already open
    }
    this.undoLog = [];
    return true;
  }

  commit() {
    if (this.undoLog === null) {
      return false;
    }
    this.undoLog = null;
    return true;
  }

  rollback() {
    if (this.undoLog === null) {
      return false;
    }
    // Newest change first, so the key ends with the value it had at BEGIN.
    for (let i = this.undoLog.length - 1; i >= 0; i--) {
      const [key, existed, oldValue] = this.undoLog[i];
        if (existed) {
          this._write(key, oldValue); // put the old value back
        } else {
          this._remove(key);          // key was new, so remove it
        }
    }
    this.undoLog = null;
    return true;
  }

  // ---------- helpers ----------

  _record(key) {
    if (this.undoLog !== null) {
      const existed = this.data.has(key);
      this.undoLog.push([key, existed, this.data.get(key)]);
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
