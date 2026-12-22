"""Train and evaluate a tiny nearest-centroid classifier using Python 3.

The made-up examples illustrate the mechanics, not real-world performance.
"""

TRAINING = [(10, "short"), (20, "short"), (50, "long"), (60, "long")]
TEST = [(18, "short"), (38, "short"), (52, "long")]


def fit_centroids(examples):
    """Learn the average training value for each label."""
    groups = {}
    for minutes, label in examples:
        groups.setdefault(label, []).append(minutes)
    return {label: sum(values) / len(values) for label, values in groups.items()}


def predict(centroids, minutes):
    """Choose the label with the closest learned average."""
    return min(centroids, key=lambda label: abs(minutes - centroids[label]))


def main():
    centroids = fit_centroids(TRAINING)
    predictions = [predict(centroids, minutes) for minutes, _ in TEST]
    model_correct = sum(prediction == label for prediction, (_, label) in zip(predictions, TEST))
    baseline_correct = sum(label == "short" for _, label in TEST)
    print(f"Centroids: {centroids}")
    print(f"Predictions: {', '.join(predictions)}")
    print(f"Model accuracy: {model_correct}/{len(TEST)}")
    print(f"Always-short baseline: {baseline_correct}/{len(TEST)}")


if __name__ == "__main__":
    main()
