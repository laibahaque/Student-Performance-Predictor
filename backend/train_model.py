import os
import json
from pathlib import Path

import joblib
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report, f1_score, precision_score, recall_score
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

from utils.evaluation import compute_metrics
from utils.preprocessing import load_and_clean_data, prepare_features

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
PLOTS_DIR = BASE_DIR / "plots"
MODELS_DIR = BASE_DIR / "models"
DATASET_PATH = DATA_DIR / "student_performance.csv"
MODEL_PATH = MODELS_DIR / "student_model.pkl"


def create_dataset(path: Path, rows: int = 500) -> pd.DataFrame:
    """Create a synthetic student performance dataset with around 500 rows."""
    rng = np.random.default_rng(42)
    data = []

    for _ in range(rows):
        study_hours = int(rng.integers(1, 16))
        attendance = int(np.clip(rng.normal(78, 12), 40, 100))
        assignments = int(np.clip(rng.normal(6.5, 2.0), 0, 10))
        previous_marks = int(np.clip(rng.normal(66, 18), 20, 100))
        participation = rng.choice(["Low", "Medium", "High"], p=[0.25, 0.4, 0.35])

        score = (study_hours * 5) + (attendance * 0.35) + (assignments * 6) + (previous_marks * 0.35)
        if participation == "Low":
            score -= 18
        elif participation == "Medium":
            score -= 6
        else:
            score += 10

        if rng.random() < 0.08:
            study_hours = np.nan
        if rng.random() < 0.08:
            attendance = np.nan
        if rng.random() < 0.08:
            assignments = np.nan
        if rng.random() < 0.08:
            previous_marks = np.nan
        if rng.random() < 0.05:
            participation = np.nan

        if rng.random() < 0.03:
            study_hours = 999
        if rng.random() < 0.03:
            attendance = 999
        if rng.random() < 0.03:
            assignments = 999
        if rng.random() < 0.03:
            previous_marks = 999

        result = "Pass" if score >= 160 else "Fail"
        if rng.random() < 0.03:
            result = "Unknown"

        data.append({
            "StudyHours": study_hours,
            "Attendance": attendance,
            "AssignmentsCompleted": assignments,
            "PreviousMarks": previous_marks,
            "ClassParticipation": participation,
            "Result": result,
        })

    df = pd.DataFrame(data)
    df.to_csv(path, index=False)
    print(f"[DATASET] Created {len(df)} rows at {path}")
    return df


def save_plots(df: pd.DataFrame) -> None:
    """Generate and save exploratory plots."""
    PLOTS_DIR.mkdir(parents=True, exist_ok=True)

    fig, ax = plt.subplots(figsize=(8, 5))
    df["StudyHours"].dropna().hist(bins=12, color="#2563EB", edgecolor="black", ax=ax)
    ax.set_title("Study Hours Distribution")
    ax.set_xlabel("Study Hours")
    ax.set_ylabel("Count")
    fig.tight_layout()
    fig.savefig(PLOTS_DIR / "study_hours_histogram.png")
    plt.close(fig)

    result_counts = df["Result"].value_counts(dropna=False)
    fig, ax = plt.subplots(figsize=(7, 5))
    result_counts.plot(kind="bar", color=["#2563EB", "#93C5FD"], ax=ax)
    ax.set_title("Pass/Fail Distribution")
    ax.set_xlabel("Result")
    ax.set_ylabel("Count")
    fig.tight_layout()
    fig.savefig(PLOTS_DIR / "result_bar_chart.png")
    plt.close(fig)

    fig, ax = plt.subplots(figsize=(6, 6))
    ax.pie(result_counts.values, labels=result_counts.index, autopct="%1.1f%%", startangle=90, colors=["#2563EB", "#93C5FD"])
    ax.set_title("Result Distribution")
    fig.tight_layout()
    fig.savefig(PLOTS_DIR / "result_pie_chart.png")
    plt.close(fig)

    numeric_df = df[["StudyHours", "Attendance", "AssignmentsCompleted", "PreviousMarks"]].copy()
    numeric_df = numeric_df.apply(pd.to_numeric, errors="coerce")
    corr = numeric_df.corr()
    fig, ax = plt.subplots(figsize=(8, 6))
    im = ax.imshow(corr, cmap="Blues")
    ax.set_xticks(range(len(corr.columns)))
    ax.set_xticklabels(corr.columns, rotation=45, ha="right")
    ax.set_yticks(range(len(corr.columns)))
    ax.set_yticklabels(corr.columns)
    for i in range(len(corr.columns)):
        for j in range(len(corr.columns)):
            ax.text(j, i, f"{corr.iloc[i, j]:.2f}", ha="center", va="center", color="black")
    ax.set_title("Correlation Heatmap")
    fig.colorbar(im, ax=ax)
    fig.tight_layout()
    fig.savefig(PLOTS_DIR / "correlation_heatmap.png")
    plt.close(fig)

    print("[EDA] Saved plots to backend/plots")


def train_and_evaluate() -> None:
    """Train the selected models and save the best one."""
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    PLOTS_DIR.mkdir(parents=True, exist_ok=True)

    if not DATASET_PATH.exists():
        create_dataset(DATASET_PATH)
    else:
        print(f"[DATASET] Existing dataset found at {DATASET_PATH}")

    df = pd.read_csv(DATASET_PATH)
    cleaned_df = load_and_clean_data(df)
    save_plots(cleaned_df)

    X, y, feature_names = prepare_features(cleaned_df)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    models = {
        "Logistic Regression": LogisticRegression(max_iter=1000, random_state=42),
        "Decision Tree": DecisionTreeClassifier(random_state=42),
        "Random Forest": RandomForestClassifier(n_estimators=200, random_state=42),
    }

    comparison = {}
    for name, model in models.items():
        model.fit(X_train, y_train)
        predictions = model.predict(X_test)
        metrics = compute_metrics(y_test, predictions)
        comparison[name] = metrics
        print(f"\n[MODEL] {name}")
        print(f"Accuracy: {metrics['accuracy']:.4f}")
        print(f"Precision: {metrics['precision']:.4f}")
        print(f"Recall: {metrics['recall']:.4f}")
        print(f"F1 Score: {metrics['f1_score']:.4f}")
        print("Confusion Matrix:")
        print(metrics["confusion_matrix"])
        print("Classification Report:")
        print(metrics["classification_report"])

    best_name = max(comparison, key=lambda key: comparison[key]["accuracy"])
    best_model = models[best_name]

    artifact = {
        "model_name": best_name,
        "model": best_model,
        "features": feature_names,
        "class_participation_mapping": {"Low": 0, "Medium": 1, "High": 2},
        "target_mapping": {"Fail": 0, "Pass": 1},
        "metrics": comparison[best_name],
        "comparison": comparison,
    }

    joblib.dump(artifact, MODEL_PATH)
    print(f"\n[BEST MODEL] {best_name} selected with accuracy {comparison[best_name]['accuracy']:.4f}")
    print(f"[MODEL] Saved trained model to {MODEL_PATH}")


if __name__ == "__main__":
    train_and_evaluate()
