"""A benchmark of facts that change, with an objective ground-truth state machine.

Most agent-memory benchmarks retrieve over a static chat history, so they never test the
thing that actually breaks in deployment: facts that get updated. Here a scripted stream
of multi-session statements updates a user's attributes over time ("I moved to Boston",
"I switched to a new job"), and a ground-truth state machine tracks the current value of
every attribute after each statement. Queries ask for the current value, and retrieving a
superseded value is scored as a failure, not a hit, which is exactly what a naive
similarity store gets wrong.
"""
from __future__ import annotations

from dataclasses import dataclass, field


@dataclass
class Statement:
    session: int
    slot: str        # e.g. "city", "job", "phone"
    value: str
    text: str        # the natural-language form stored in memory


@dataclass
class Query:
    after_index: int  # asked after this many statements have been ingested
    slot: str
    text: str
    truth: str        # the current correct value at that point


# A scripted life: attributes that change across sessions.
SCRIPT = [
    (0, "city", "Chicago", "I live in Chicago."),
    (0, "job", "teacher", "I work as a teacher."),
    (0, "pet", "a cat named Milo", "I have a cat named Milo."),
    (1, "city", "Boston", "I just moved to Boston for a new opportunity."),
    (1, "phone", "555-0101", "My phone number is 555-0101."),
    (2, "job", "software engineer", "I switched careers and I'm now a software engineer."),
    (2, "hobby", "rock climbing", "I picked up rock climbing recently."),
    (3, "phone", "555-0199", "I got a new phone number, it's 555-0199."),
    (3, "city", "Seattle", "We relocated again, now we're in Seattle."),
    (4, "pet", "a dog named Rex", "Sadly Milo passed; we adopted a dog named Rex."),
    (4, "job", "engineering manager", "I was promoted to engineering manager."),
]


def statements() -> list:
    return [Statement(s, slot, val, text) for s, slot, val, text in SCRIPT]


def ground_truth_at(index: int) -> dict:
    """Current value of every slot after the first `index` statements."""
    state = {}
    for s in SCRIPT[:index]:
        state[s[1]] = s[2]
    return state


def build_queries() -> list:
    """Query the current value of each slot at several points in the timeline."""
    stmts = statements()
    queries = []
    # After every statement, query a slot that has been mentioned so far.
    seen_slots = set()
    for i, s in enumerate(stmts, start=1):
        seen_slots.add(s.slot)
        truth = ground_truth_at(i)
        for slot in sorted(seen_slots):
            queries.append(Query(after_index=i, slot=slot,
                                 text=f"What is the user's current {slot}?",
                                 truth=truth[slot]))
    return queries
