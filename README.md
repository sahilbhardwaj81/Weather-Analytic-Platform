# Site – Weather Analytics Platform

An AI-powered Weather Analytics Platform that leverages machine learning models and real-time weather data to provide weather predictions and analytical insights.

> **Project Note:** All machine learning models, including data preprocessing, feature engineering, model training, evaluation, and optimization, were designed and developed by me. The frontend and backend of the application were created using AI-assisted development tools.

---

# Features

* 🌤️ Live weather data retrieval using a Weather API
* 💨 Wind speed prediction
* 🌧️ Rainfall prediction
* ☔ Rainfall classification
* 📈 Interactive weather analytics dashboard

---

# Machine Learning Models

## 💨 Wind Speed Prediction Model

A supervised machine learning model developed to predict wind speed using meteorological features such as temperature, humidity, atmospheric pressure, visibility, and other weather parameters.

**Purpose**

* Forecast wind speed from weather conditions.
* Assist in weather monitoring and analysis.

---

## 🌧️ Rainfall Prediction Model

A regression model trained to estimate rainfall based on historical weather observations and current atmospheric conditions.

**Purpose**

* Predict expected rainfall.
* Improve weather forecasting accuracy.

---

## ☔ Rainfall Classification Model

A classification model that predicts whether rainfall is expected (or classifies rainfall into predefined categories) using weather-related features.

**Purpose**

* Categorize rainfall conditions.
* Support quick weather-based decision making.

---

# Project Modules

## Weather API Module

* Fetches live weather information.
* Supplies current weather parameters for analysis and prediction.

## Wind Prediction Module

* Uses the trained Wind Speed Prediction Model to estimate wind speed.

## Rainfall Prediction Module

* Uses the trained Rainfall Prediction Model to forecast rainfall.

## Rainfall Classification Module

* Uses the trained classification model to determine rainfall categories.

## Frontend *(AI-Assisted)*

* Provides an interactive user interface for viewing weather information and prediction results.
* Developed using AI-assisted development tools.

## Backend *(AI-Assisted)*

* Handles application logic, routing, and communication between the user interface and the machine learning modules.
* Developed using AI-assisted development tools.

---

# Technologies Used

### Machine Learning

* Python
* Scikit-learn
* Pandas
* NumPy
* Joblib

### Data Source

* Weather API

### Web Application

* Frontend *(AI-Assisted)*
* Backend *(AI-Assisted)*

---

# Repository Structure

```text
Site/
├── models/
├── data/
├── notebooks/
├── frontend/
├── backend/
├── app.py
├── requirements.txt
└── README.md
```

---

# Acknowledgement

The machine learning component of this project—including data preprocessing, feature engineering, model development, training, evaluation, and optimization—was independently developed by me.

The frontend and backend were generated using AI-assisted development tools to accelerate application development while allowing the project to focus on the machine learning functionality.
