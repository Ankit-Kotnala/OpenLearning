import importlib.util
import sys
import unittest
from dataclasses import FrozenInstanceError
from datetime import date, datetime, timedelta
from pathlib import Path

path = Path('public/examples/oop/lending.py')
spec = importlib.util.spec_from_file_location('lending', path)
module = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = module
spec.loader.exec_module(module)
BookCopy, FixedDaysPolicy, Library = module.BookCopy, module.FixedDaysPolicy, module.Library

class LendingTest(unittest.TestCase):
    def setUp(self):
        self.copy = BookCopy('C-1', 'Book', FixedDaysPolicy(14))
        self.start = date(2026, 1, 1)

    def test_lifecycle_and_immutable_snapshots(self):
        loan = self.copy.borrow(' member ', self.start)
        self.assertEqual((loan.member_id, loan.due), ('member', date(2026, 1, 15)))
        with self.assertRaises(ValueError): self.copy.borrow('another', self.start)
        self.assertIs(self.copy.active_loan, loan)
        with self.assertRaises(FrozenInstanceError): loan.member_id = 'changed'
        returned = self.copy.return_copy(date(2026, 1, 10))
        self.assertIsNone(self.copy.active_loan)
        self.assertEqual(self.copy.history, (returned,))
        self.assertIsNone(loan.returned)
        with self.assertRaises(ValueError): self.copy.return_copy(date(2026, 1, 11))
        with self.assertRaises(ValueError): self.copy.borrow('other', date(2026, 1, 9))
        self.assertIsNone(self.copy.active_loan)
        self.copy.borrow('other', date(2026, 1, 10))

    def test_invalid_input_does_not_change_state(self):
        for member, checkout in [('', self.start), ('  ', self.start), (None, self.start), ('member', '2026-01-01'), ('member', datetime(2026, 1, 1))]:
            with self.subTest(member=member, checkout=checkout):
                with self.assertRaises(ValueError): self.copy.borrow(member, checkout)
                self.assertIsNone(self.copy.active_loan)
        self.copy.borrow('member', self.start)
        with self.assertRaises(ValueError): self.copy.return_copy(date(2025, 12, 31))
        self.assertIsNotNone(self.copy.active_loan)
        self.assertEqual(self.copy.history, ())

    def test_policy_validation(self):
        for days in (0, -1, True, 1.5):
            with self.subTest(days=days):
                with self.assertRaises(ValueError): FixedDaysPolicy(days)
        class BadPolicy:
            def due_date(self, checkout): return checkout - timedelta(days=1)
        copy = BookCopy('C-2', 'Book', BadPolicy())
        with self.assertRaises(ValueError): copy.borrow('member', self.start)
        self.assertIsNone(copy.active_loan)

    def test_library_identity(self):
        library = Library()
        library.add(self.copy)
        self.assertIs(library.get(' C-1 '), self.copy)
        with self.assertRaises(ValueError): library.add(BookCopy('C-1', 'Other', FixedDaysPolicy(1)))
        with self.assertRaises(ValueError): library.get('missing')
        with self.assertRaises(ValueError): library.add('not a copy')

if __name__ == '__main__': unittest.main()
