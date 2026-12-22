"""Small in-memory lending model for the object-oriented design course.

Run with Python 3.9+: python3 lending.py
This example is single-process and not safe for concurrent updates. Data resets
when the program exits; it does not provide persistence or authentication.
"""
from __future__ import annotations

from dataclasses import dataclass, replace
from datetime import date, datetime, timedelta
from typing import Protocol


def _required_text(value: str, label: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{label} must be non-empty text")
    return value.strip()


def _day(value: date, label: str) -> date:
    if not isinstance(value, date) or isinstance(value, datetime):
        raise ValueError(f"{label} must be a date")
    return value


class LoanPolicy(Protocol):
    """A policy must return a due date on or after the checkout date."""
    def due_date(self, checkout: date) -> date: ...


@dataclass(frozen=True)
class FixedDaysPolicy:
    days: int

    def __post_init__(self) -> None:
        if isinstance(self.days, bool) or not isinstance(self.days, int) or self.days < 1:
            raise ValueError("days must be a positive integer")

    def due_date(self, checkout: date) -> date:
        return _day(checkout, "checkout") + timedelta(days=self.days)


@dataclass(frozen=True)
class Loan:
    member_id: str
    checkout: date
    due: date
    returned: date | None = None


class BookCopy:
    """Own the transitions of one identifiable copy, not an entire title."""
    def __init__(self, copy_id: str, title: str, policy: LoanPolicy) -> None:
        self._copy_id = _required_text(copy_id, "copy_id")
        self._title = _required_text(title, "title")
        self._policy = policy
        self._active: Loan | None = None
        self._history: list[Loan] = []

    @property
    def copy_id(self) -> str:
        return self._copy_id

    @property
    def title(self) -> str:
        return self._title

    @property
    def active_loan(self) -> Loan | None:
        return self._active

    @property
    def history(self) -> tuple[Loan, ...]:
        return tuple(self._history)

    def borrow(self, member_id: str, checkout: date) -> Loan:
        if self._active is not None:
            raise ValueError("copy is already borrowed")
        member_id = _required_text(member_id, "member_id")
        checkout = _day(checkout, "checkout")
        if self._history and checkout < self._history[-1].returned:
            raise ValueError("checkout cannot be before the last return")
        due = _day(self._policy.due_date(checkout), "due date")
        if due < checkout:
            raise ValueError("due date cannot be before checkout")
        loan = Loan(member_id, checkout, due)
        self._active = loan
        return loan

    def return_copy(self, returned: date) -> Loan:
        if self._active is None:
            raise ValueError("copy is not borrowed")
        returned = _day(returned, "return date")
        if returned < self._active.checkout:
            raise ValueError("return date cannot be before checkout")
        completed = replace(self._active, returned=returned)
        self._history.append(completed)
        self._active = None
        return completed


class Library:
    def __init__(self) -> None:
        self._copies: dict[str, BookCopy] = {}

    def add(self, copy: BookCopy) -> None:
        if not isinstance(copy, BookCopy):
            raise ValueError("copy must be a BookCopy")
        if copy.copy_id in self._copies:
            raise ValueError("duplicate copy ID")
        self._copies[copy.copy_id] = copy

    def get(self, copy_id: str) -> BookCopy:
        copy_id = _required_text(copy_id, "copy_id")
        try:
            return self._copies[copy_id]
        except KeyError:
            raise ValueError("unknown copy ID") from None


def main() -> None:
    library = Library()
    library.add(BookCopy("C-1", "The Little Book", FixedDaysPolicy(14)))
    copy = library.get("C-1")
    loan = copy.borrow("member-1", date(2026, 1, 1))
    print(f"{copy.copy_id} due {loan.due.isoformat()}")
    completed = copy.return_copy(date(2026, 1, 10))
    print(f"Returned {completed.returned.isoformat()}; available: {copy.active_loan is None}")


if __name__ == "__main__":
    main()
