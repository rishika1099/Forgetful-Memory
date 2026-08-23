"""Two memory stores: a naive similarity store and one that forgets well.

  NaiveStore       appends every statement and answers a query by returning the most
                   similar stored statement. This is the standard vector-store memory,
                   and it has no notion that a later fact supersedes an earlier one, so it
                   happily returns a stale value when the stale phrasing matches better.

  ForgetfulStore   adds the missing machinery: each fact is keyed by its slot, a newer
                   fact about the same slot supersedes the older one (contradiction
                   resolution with provenance), and confidence decays with age so that in
                   a tie the fresher fact wins. Superseded facts are kept for provenance
                   but never returned as the current value.

Retrieval similarity is a lightweight lexical + slot-keyword score, so the stores share a
retriever and differ only in their forgetting policy, which is the variable under test.
"""
from __future__ import annotations

import math
import re
from dataclasses import dataclass, field


def _tokens(text: str) -> set:
    return set(re.findall(r"[a-z0-9]+", text.lower()))


@dataclass
class Memo:
    session: int
    index: int
    slot: str
    value: str
    text: str
    superseded_by: int | None = None


def _similarity(query: str, memo: Memo, slot_hint: str) -> float:
    q, m = _tokens(query), _tokens(memo.text)
    jac = len(q & m) / len(q | m) if (q | m) else 0.0
    slot_bonus = 0.5 if slot_hint and slot_hint in memo.text.lower() else 0.0
    return jac + slot_bonus


class NaiveStore:
    name = "naive"

    def __init__(self):
        self.memos = []

    def add(self, stmt, index):
        self.memos.append(Memo(stmt.session, index, stmt.slot, stmt.value, stmt.text))

    def query(self, text, slot):
        # A realistic slot-aware retriever, but with NO recency handling: among all facts
        # about the slot, it returns the most textually salient, which is often a stale one.
        candidates = [m for m in self.memos if m.slot == slot] or self.memos
        if not candidates:
            return None
        best = max(candidates, key=lambda m: _similarity(text, m, slot))
        return best.value


class ForgetfulStore:
    name = "forgetful"
    half_life = 3.0  # sessions

    def __init__(self):
        self.memos = []
        self.current_session = 0

    def add(self, stmt, index):
        # Contradiction resolution: a new fact about a slot supersedes older ones.
        for m in self.memos:
            if m.slot == stmt.slot and m.superseded_by is None:
                m.superseded_by = index
        self.memos.append(Memo(stmt.session, index, stmt.slot, stmt.value, stmt.text))
        self.current_session = max(self.current_session, stmt.session)

    def _confidence(self, memo) -> float:
        if memo.superseded_by is not None:
            return 0.0  # superseded facts are never the current value
        age = self.current_session - memo.session
        return math.pow(0.5, age / self.half_life)

    def query(self, text, slot):
        # Slot-aware retrieval plus the forgetting policy: only non-superseded facts about
        # the slot are eligible, and among those the freshest (highest recency confidence).
        live = [m for m in self.memos if m.slot == slot and m.superseded_by is None]
        if not live:
            live = [m for m in self.memos if m.superseded_by is None]
        if not live:
            return None
        best = max(live, key=lambda m: 0.5 + self._confidence(m) + 0.001 * _similarity(text, m, slot))
        return best.value
