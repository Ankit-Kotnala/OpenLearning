"""Add up user-supplied illustrative cost assumptions; does not call AWS.

Run: python3 estimate-cost.py assumptions.csv
Rates must use the same currency. This is not an AWS quote or bill.
"""

import argparse
import csv
import sys
from decimal import Decimal, DecimalException, ROUND_HALF_UP

REQUIRED = ("item", "quantity", "unit_price")


def read_assumptions(path):
    """Read and validate all rows before producing a result."""
    with open(path, encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source, strict=True)
        if not reader.fieldnames or any(name not in reader.fieldnames for name in REQUIRED):
            raise ValueError("CSV must include item, quantity, and unit_price columns.")
        if len(set(reader.fieldnames)) != len(reader.fieldnames):
            raise ValueError("CSV column names must be unique.")
        rows = []
        seen = set()
        for line, row in enumerate(reader, start=2):
            if None in row:
                raise ValueError(f"Line {line}: too many fields.")
            item = (row.get("item") or "").strip()
            if not item:
                raise ValueError(f"Line {line}: item is required.")
            if item.casefold() in seen:
                raise ValueError(f"Line {line}: duplicate item.")
            try:
                quantity = Decimal((row.get("quantity") or "").strip())
                unit_price = Decimal((row.get("unit_price") or "").strip())
            except DecimalException as error:
                raise ValueError(f"Line {line}: quantity and unit_price must be numbers.") from error
            if not quantity.is_finite() or not unit_price.is_finite() or quantity < 0 or unit_price < 0:
                raise ValueError(f"Line {line}: quantity and unit_price must be finite and non-negative.")
            rows.append((item, quantity, unit_price))
            seen.add(item.casefold())
    if not rows:
        raise ValueError("CSV has no assumptions to estimate.")
    return rows


def main():
    parser = argparse.ArgumentParser(description="Add illustrative, user-supplied assumptions; no AWS calls are made.")
    parser.add_argument("csv_file", help="CSV file with item, quantity, and unit_price")
    args = parser.parse_args()
    try:
        rows = read_assumptions(args.csv_file)
        total = sum((quantity * price for _, quantity, price in rows), Decimal("0"))
        total = total.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
    except (OSError, UnicodeError, csv.Error, DecimalException, ValueError) as error:
        print(f"Cannot estimate: {error}", file=sys.stderr)
        return 1
    print(f"Items: {len(rows)}")
    print(f"Illustrative total: {total}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
