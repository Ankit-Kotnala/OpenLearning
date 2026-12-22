"""Summarize a CSV reading log. Run: python3 reading-log.py reading.csv"""

import argparse
import csv
import sys


def read_log(path):
    """Return valid (day, minutes) records, reporting invalid rows to stderr."""
    with open(path, encoding="utf-8", newline="") as source:
        reader = csv.DictReader(source)
        if not reader.fieldnames or not {"day", "minutes"}.issubset(reader.fieldnames):
            raise ValueError("The CSV file needs day and minutes columns.")

        records = []
        for row in reader:
            day = (row.get("day") or "").strip()
            try:
                minutes = int((row.get("minutes") or "").strip())
                if not day or minutes < 0:
                    raise ValueError("day is empty or minutes is negative")
            except ValueError:
                print(f"Skipped line {reader.line_num}: invalid day or minutes.", file=sys.stderr)
                continue
            records.append((day, minutes))
    return records


def summarize(records):
    """Return summary values, or None when there are no valid records."""
    if not records:
        return None
    total = sum(minutes for _, minutes in records)
    # max returns the first matching record when there is a tie.
    busiest_day, busiest_minutes = max(records, key=lambda record: record[1])
    return len(records), total, total / len(records), busiest_day, busiest_minutes


def main(argv=None):
    parser = argparse.ArgumentParser(description="Summarize a reading log CSV file.")
    parser.add_argument("path", nargs="?", default="reading.csv", help="path to the CSV file")
    args = parser.parse_args(argv)
    try:
        result = summarize(read_log(args.path))
    except (OSError, UnicodeError, ValueError, csv.Error) as error:
        print(f"Could not read the reading log: {error}", file=sys.stderr)
        return 1

    if result is None:
        print("No valid data to summarize.")
        return 0
    count, total, average, busiest_day, busiest_minutes = result
    print(f"Valid days: {count}")
    print(f"Total minutes: {total}")
    print(f"Average minutes: {average:.1f}")
    print(f"Most: {busiest_day} ({busiest_minutes} minutes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
