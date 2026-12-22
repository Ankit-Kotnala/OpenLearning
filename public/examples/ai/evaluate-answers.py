"""Compare human-reviewed AI behavior labels using Python's standard library.

Run: python3 evaluate-answers.py ai-evaluation.csv
The comparison does not check factual claims or call an AI model.
"""

import argparse
import csv
import sys
from collections import defaultdict

REQUIRED = ("case_id", "category", "expected", "observed")
LABELS = {"supported", "unsupported", "abstain"}


def read_cases(path):
    """Read all cases or raise ValueError; do not report partial results."""
    with open(path, encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source, strict=True)
        if not reader.fieldnames or any(name not in reader.fieldnames for name in REQUIRED):
            raise ValueError("CSV must include case_id, category, expected, and observed columns.")
        if len(set(reader.fieldnames)) != len(reader.fieldnames):
            raise ValueError("CSV column names must be unique.")
        cases = []
        seen_ids = set()
        for line_number, row in enumerate(reader, start=2):
            if None in row:
                raise ValueError(f"Line {line_number}: too many fields.")
            case = {key: (row.get(key) or "").strip() for key in REQUIRED}
            if not case["case_id"] or not case["category"]:
                raise ValueError(f"Line {line_number}: case_id and category are required.")
            if case["case_id"] in seen_ids:
                raise ValueError(f"Line {line_number}: duplicate case_id {case['case_id']}.")
            if case["expected"] not in LABELS or case["observed"] not in LABELS:
                raise ValueError(f"Line {line_number}: labels must be supported, unsupported, or abstain.")
            seen_ids.add(case["case_id"])
            cases.append(case)
    if not cases:
        raise ValueError("CSV has no cases to evaluate.")
    return cases


def summarize(cases):
    """Count agreement overall and by category, preserving category order."""
    categories = defaultdict(lambda: [0, 0])
    matches = 0
    for case in cases:
        matched = case["expected"] == case["observed"]
        matches += matched
        categories[case["category"]][0] += matched
        categories[case["category"]][1] += 1
    return matches, categories


def main():
    parser = argparse.ArgumentParser(description="Compare reviewed answer labels; no model is called.")
    parser.add_argument("csv_file", help="CSV file containing reviewed cases")
    args = parser.parse_args()
    try:
        cases = read_cases(args.csv_file)
    except (OSError, UnicodeError, csv.Error, ValueError) as error:
        print(f"Cannot evaluate: {error}", file=sys.stderr)
        return 1
    matches, categories = summarize(cases)
    print(f"Cases: {len(cases)}")
    print(f"Label matches: {matches}")
    print(f"Agreement: {matches / len(cases):.1%}")
    print("By category:")
    for category, (matched, total) in categories.items():
        print(f"  {category}: {matched}/{total}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
