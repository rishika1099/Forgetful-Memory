#!/usr/bin/env python3
"""Benchmark memory stores on facts that change across sessions.

    python3 run_memory.py

Replays the scripted statement stream into each store, and after each statement queries
the current value of every slot mentioned so far. Retrieving a superseded value is a
failure. The headline is the gap between a naive similarity store and one with an explicit
forgetting policy, split out by whether the queried fact had been updated.
"""
from __future__ import annotations

import json
import os
import time

from memory.benchmark import build_queries, statements
from memory.config import DASHBOARD, RESULTS
from memory.stores import ForgetfulStore, NaiveStore


def evaluate(store_cls) -> dict:
    stmts = statements()
    queries = build_queries()
    # Track, per slot, how many times it has been (re)stated, to mark updated queries.
    store = store_cls()
    correct = updated_correct = updated_total = 0
    stale_examples = []
    per_query = []
    # Precompute how many statements exist for each slot up to each index.
    for q in queries:
        # Rebuild the store up to q.after_index (fresh, so state is exact).
        store = store_cls()
        seen_counts = {}
        for i, s in enumerate(stmts[:q.after_index], start=1):
            store.add(s, i)
            seen_counts[s.slot] = seen_counts.get(s.slot, 0) + 1
        answer = store.query(q.text, q.slot)
        ok = (answer == q.truth)
        was_updated = seen_counts.get(q.slot, 0) > 1
        correct += int(ok)
        if was_updated:
            updated_total += 1
            updated_correct += int(ok)
            if not ok and len(stale_examples) < 8:
                stale_examples.append({"query": q.text, "returned": answer, "truth": q.truth})
        per_query.append({"slot": q.slot, "after": q.after_index, "updated": was_updated,
                          "answer": answer, "truth": q.truth, "correct": ok})
    n = len(queries)
    return {
        "accuracy": round(correct / n, 4),
        "updated_accuracy": round(updated_correct / max(updated_total, 1), 4),
        "n_queries": n, "n_updated": updated_total,
        "stale_examples": stale_examples,
        "per_query": per_query,
    }


def main() -> None:
    began = time.time()
    results = {}
    for cls in (NaiveStore, ForgetfulStore):
        r = evaluate(cls)
        results[cls.name] = r
        print(f"  {cls.name:<10} overall {r['accuracy']:.2f}  on-updated-facts {r['updated_accuracy']:.2f} "
              f"({r['n_updated']} updated queries)", flush=True)

    gain = results["forgetful"]["updated_accuracy"] - results["naive"]["updated_accuracy"]
    print(f"  forgetting policy improves updated-fact accuracy by {gain:+.2f}", flush=True)

    payload = {
        "generated": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "runtime_seconds": round(time.time() - began, 2),
        "n_statements": len(statements()),
        "stores": results,
        "updated_gain": round(gain, 4),
    }
    os.makedirs(RESULTS, exist_ok=True)
    os.makedirs(DASHBOARD, exist_ok=True)
    json.dump(payload, open(os.path.join(RESULTS, "memory.json"), "w"), indent=2)
    with open(os.path.join(DASHBOARD, "data.js"), "w") as handle:
        handle.write("window.MEMORY = ")
        json.dump(payload, handle, indent=2)
        handle.write(";\n")
    print(f"\ndone in {time.time() - began:.2f}s -> results/memory.json", flush=True)


if __name__ == "__main__":
    main()
