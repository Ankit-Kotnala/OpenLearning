"""Illustrate average in-flight work using L = throughput * average time.

Run: python3 capacity-plan.py traffic.csv
This assumes a stable system and consistent measurement boundaries. It is not
peak concurrency, a tail-latency calculation, or a capacity guarantee.
"""

import argparse
import csv
import sys
from decimal import Decimal, DecimalException, ROUND_HALF_UP

REQUIRED = ("scenario", "throughput_per_second", "mean_latency_ms")


def read_scenarios(path):
    with open(path, encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source, strict=True)
        if not reader.fieldnames or any(name not in reader.fieldnames for name in REQUIRED):
            raise ValueError("CSV must include scenario, throughput_per_second, and mean_latency_ms columns.")
        if len(set(reader.fieldnames)) != len(reader.fieldnames):
            raise ValueError("CSV column names must be unique.")
        rows = []
        seen = set()
        for line, row in enumerate(reader, start=2):
            if None in row:
                raise ValueError(f"Line {line}: too many fields.")
            scenario = (row.get("scenario") or "").strip()
            if not scenario:
                raise ValueError(f"Line {line}: scenario is required.")
            if scenario.casefold() in seen:
                raise ValueError(f"Line {line}: duplicate scenario.")
            try:
                rate = Decimal((row.get("throughput_per_second") or "").strip())
                latency = Decimal((row.get("mean_latency_ms") or "").strip())
            except DecimalException as error:
                raise ValueError(f"Line {line}: rate and latency must be numbers.") from error
            if not rate.is_finite() or not latency.is_finite() or rate < 0 or latency < 0:
                raise ValueError(f"Line {line}: rate and latency must be finite and non-negative.")
            rows.append((scenario, rate, latency))
            seen.add(scenario.casefold())
    if not rows:
        raise ValueError("CSV has no scenarios to calculate.")
    return rows


def main():
    parser = argparse.ArgumentParser(description="Calculate illustrative average in-flight work from supplied means.")
    parser.add_argument("csv_file", help="CSV file containing scenario, throughput_per_second, and mean_latency_ms")
    args = parser.parse_args()
    try:
        rows = read_scenarios(args.csv_file)
        results = [(name, (rate * latency / Decimal("1000")).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))
                   for name, rate, latency in rows]
    except (OSError, UnicodeError, csv.Error, DecimalException, ValueError) as error:
        print(f"Cannot calculate: {error}", file=sys.stderr)
        return 1
    for name, average in results:
        print(f"{name}: {average} average in flight")
    return 0


if __name__ == "__main__":
    sys.exit(main())
