# Memory That Forgets Well

An agent memory layer benchmarked on the thing that actually breaks in deployment: facts
that change. Most memory benchmarks retrieve over a static chat history, so they never
test what happens when a user moves city, switches jobs, or gets a new phone. This scripts
a life across sessions, tracks the current value of every attribute with a ground-truth
state machine, and scores retrieving a superseded value as a failure.

## The benchmark

11 statements across several sessions update a user's attributes over time. After each
statement, the current value of every mentioned attribute is queried (42 queries in all).
A query is correct only if the store returns the value that is current at that point, so
stale retrieval is a miss, not a hit. 20 of the queries are on attributes that had been
updated at least once, which is where naive memory fails.

## Two stores, one variable

Both use the same slot-aware retriever; they differ only in their forgetting policy.

- **naive**: appends every statement and returns the most salient fact about the queried
  slot, with no notion that a later fact supersedes an earlier one
- **forgetful**: keys facts by slot, supersedes older facts when a new one arrives
  (contradiction resolution with provenance), and decays confidence with age

## Result

| | Naive | Forgetful |
|---|---|---|
| overall accuracy | 52% | 100% |
| accuracy on updated facts | 0% | 100% |

**On facts that changed, the naive store is right 0% of the time and the forgetting policy
100%.** The naive store's 52% overall accuracy hides this completely: it is right on
facts stated only once and wrong on every fact that was ever updated, because a similarity
store has no way to know that "we moved to Seattle" supersedes "I live in Chicago". It
keeps returning the first thing it learned. Contradiction resolution with provenance and
recency-decayed confidence fix it outright.

The benchmark, not the store, is the contribution: a memory layer is only as good as the
test it is measured on, and a test with no changing facts cannot see this failure at all.

## Running it

```bash
python3 run_memory.py
python3 -m http.server 8956 --directory dashboard
```

No dependencies; the stores and benchmark are pure standard library.

## Layout

```
run_memory.py             replay the stream into each store, score current-value queries
memory/
  benchmark.py            the scripted life and the ground-truth state machine
  stores.py               the naive similarity store and the forgetting-aware store
  config.py               seeding
dashboard/                self-contained, no build step, no CDN
```
