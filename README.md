# Arena Nexus Telemetry Simulator & Churn Prediction System

## Project Overview

Arena Nexus is a fictional live-service multiplayer game.

This project simulates realistic gaming telemetry for 10,000 players over 365 days and builds a complete machine learning pipeline for player churn prediction and retention recommendations.

The project follows an end-to-end game analytics workflow similar to what would be used in a modern gaming company.

---

## Objectives

* Generate realistic player telemetry
* Simulate player behavior and churn
* Engineer machine learning features
* Predict player churn
* Identify root causes of churn
* Generate retention recommendations

---

## Project Architecture

Telemetry Generation

↓

Feature Engineering

↓

Churn Label Creation

↓

Machine Learning Dataset

↓

Random Forest Churn Prediction

↓

Root Cause Analysis

↓

Retention Recommendation Engine

---

## Telemetry Data Generated

### Players

* Player ID
* Join Date
* Region
* Age Group
* Device Tier
* Player Type
* Skill Rating

### Sessions

* Login Time
* Logout Time
* Session Duration
* Matches Per Session

### Matches

* Match Results
* Kills
* Deaths
* Assists
* Map Name
* Game Mode

### Devices

* FPS
* Ping
* Crash Count
* Loading Time

### Social Activity

* Friends Online
* Party Matches
* Guild Activity Score

### Patches

* Patch Date
* Patch Type
* Impact Level

---

## Player Archetypes

* Casual
* Competitive
* Social
* Hardcore
* Returning

Each archetype has unique gameplay behavior, activity patterns, social engagement, and churn likelihood.

---

## Churn Factors Simulated

### Matchmaking Frustration

* Losing streaks
* Skill mismatch

### Content Fatigue

* Repeated maps
* Repeated game modes

### Performance Issues

* FPS degradation
* Crashes
* High ping

### Social Isolation

* Friends becoming inactive
* Reduced guild participation

### Progression Stagnation

* Slow advancement
* Lack of rewards

---

## Feature Engineering

Player-level features were generated including:

* Average Session Duration
* Average Matches Per Session
* Total Sessions
* Win Rate
* Average Kills
* Average Deaths
* Average Assists
* Average FPS
* Average Ping
* Average Crashes
* Average Friends Online
* Average Party Matches
* Average Guild Activity

---

## Machine Learning Model

Algorithm Used:

Random Forest Classifier

Model Tasks:

* Churn Prediction
* Feature Importance Analysis

Evaluation Metrics:

* Accuracy
* Precision
* Recall
* F1 Score

---

## Root Cause Analysis

The project analyzes major drivers of churn including:

* Poor network performance
* Low FPS
* Low social engagement
* Reduced playtime
* Low win rates

---

## Retention Recommendation Engine

The system generates recommendations such as:

* Network Optimization
* Performance Settings Guide
* Guild Event Invitation
* Easier Matchmaking
* Retention Bonuses

---

## Project Structure

telemetry_simulator/

├── data/

├── generators/

├── notebooks/

├── features/

├── models/

├── predictions/

├── config.py

├── main.py

└── README.md

---

## Technology Stack

* Python
* Pandas
* NumPy
* Scikit-Learn
* Matplotlib
* Jupyter Notebook

---

## Future Improvements

* XGBoost
* SHAP Explainability
* Streamlit Dashboard
* Real-Time Telemetry Streaming
* Deep Learning Based Churn Prediction

---

## Author

Arena Nexus Analytics Project

Built as an end-to-end Game Data Engineering and Machine Learning project.
