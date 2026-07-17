from pathlib import Path

import numpy as np
import pandas as pd


FEATURE_COLUMNS = ["StudyHours", "Attendance", "AssignmentsCompleted", "PreviousMarks", "ClassParticipation"]
TARGET_COLUMN = "Result"


def clean_numeric_column(series: pd.Series) -> pd.Series:
    """Convert numeric data and replace invalid values with NaN."""
    cleaned = pd.to_numeric(series, errors="coerce")
    return cleaned


def load_and_clean_data(dataframe: pd.DataFrame) -> pd.DataFrame:
    """Clean the raw dataset and return a processed dataframe."""
    print("[PREPROCESS] Loading dataset")
    df = dataframe.copy()

    print("[PREPROCESS] Handling missing values")
    numeric_columns = ["StudyHours", "Attendance", "AssignmentsCompleted", "PreviousMarks"]
    for column in numeric_columns:
        df[column] = clean_numeric_column(df[column])
        median_value = df[column].median()
        df[column] = df[column].fillna(median_value)

    df["ClassParticipation"] = df["ClassParticipation"].astype(str).str.strip().str.title()
    df["ClassParticipation"] = df["ClassParticipation"].replace({"": np.nan})
    participation_mode = df["ClassParticipation"].mode()[0]
    df["ClassParticipation"] = df["ClassParticipation"].fillna(participation_mode)

    invalid_participation = ~df["ClassParticipation"].isin(["Low", "Medium", "High"])
    if invalid_participation.any():
        print("[PREPROCESS] Replaced invalid participation values")
        df.loc[invalid_participation, "ClassParticipation"] = participation_mode

    print("[PREPROCESS] Removing duplicate rows")
    df.drop_duplicates(inplace=True)

    print("[PREPROCESS] Handling invalid target values")
    df[TARGET_COLUMN] = df[TARGET_COLUMN].astype(str).str.strip().str.title()
    df.loc[~df[TARGET_COLUMN].isin(["Pass", "Fail"]), TARGET_COLUMN] = "Fail"

    print("[PREPROCESS] Cleaning complete")
    return df


def prepare_features(cleaned_df: pd.DataFrame):
    """Create the feature matrix and target vector for training."""
    df = cleaned_df.copy()
    participation_mapping = {"Low": 0, "Medium": 1, "High": 2}
    df["ClassParticipation"] = df["ClassParticipation"].map(participation_mapping)

    X = df[["StudyHours", "Attendance", "AssignmentsCompleted", "PreviousMarks", "ClassParticipation"]].values
    y = df["Result"].map({"Fail": 0, "Pass": 1}).to_numpy()
    feature_names = ["StudyHours", "Attendance", "AssignmentsCompleted", "PreviousMarks", "ClassParticipation"]
    return X, y, feature_names
