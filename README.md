# 🚗 Car Price Prediction using Machine Learning

![Python](https://img.shields.io/badge/Python-3.12-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-REST_API-green)
![Node.js](https://img.shields.io/badge/Node.js-Express-brightgreen)
![Scikit Learn](https://img.shields.io/badge/Scikit--learn-Random_Forest-orange)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

An end-to-end Machine Learning project that predicts used car prices using Random Forest Regression, deployed with FastAPI and integrated with a Node.js web application.

## Table of Contents

- [Overview](#overview)
- [Demo](#demo)
- [Features](#features)
- [Dataset](#dataset)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Application Flow](#application-flow)
- [Machine Learning Workflow](#machine-learning-workflow)
- [Model Performance](#model-performance)
- [Project Structure](#project-structure)
- [REST API](#rest-api)
- [Installation](#installation)
- [How to Run](#how-to-run)
- [Docker](#run-with-docker)
- [Key Learnings](#key-learnings)
- [Future Improvements](#future-improvements)
- [License](#license)

## Overview
This project predicts the selling price of a used car using a trained **Random Forest Regression** model. The machine learning model is served through a **FastAPI REST API** and integrated with a **Node.js + Express + EJS** web interface.

The project demonstrates an end-to-end machine learning workflow: data analysis, model training, model serialization, API deployment, and web application integration.

## ⭐ Project Highlights

- Built an end-to-end Machine Learning application
- Compared three regression models
- Achieved **R² = 0.96** with Random Forest Regression
- Deployed the model using FastAPI
- Integrated with a Node.js + Express frontend
- Dockerized for easier deployment

## Demo
**Home Page**
![Home Page](/screenshots/home.PNG) 

**Prediction Response**
![Prediction Response](/screenshots/prediction.PNG) 

## Features
- Used car price prediction
- Dynamic dropdown values from API
- FastAPI Swagger documentation
- Node.js web interface
- Bootstrap 5 responsive UI
- Random Forest model saved with Joblib
- Docker and Docker Compose support
- GitHub Actions CI workflow

## Dataset
The dataset contains historical used car information including:

- Year
- Present Price
- Kilometers Driven
- Fuel Type
- Seller Type
- Transmission
- Owner

Target variable:

- Selling Price

## Tech Stack
### Backend & Machine Learning
- Python
- Pandas
- NumPy
- Scikit-learn
- Joblib
- FastAPI
- Uvicorn

### Web Application
- Node.js
- Express.js
- EJS
- Axios
- Bootstrap 5

## 🏗️ System Architecture
```text
                Browser
                   │
                   ▼
      Node.js + Express + EJS
          (Web Application)
                   │
        HTTP POST /predict
                   │
                   ▼
           FastAPI REST API
                   │
                   ▼
     Random Forest Regression
        (car_prediction_model.pkl)
                   │
          Prediction Response
                   │
           JSON Response
                   │
                   ▼
        Display on Web Page
```

## 🔄 Application Flow
```text
User enters car details
          │
          ▼
Node.js collects form data
          │
          ▼
POST /predict
          │
          ▼
FastAPI validates input
          │
          ▼
Random Forest predicts price
          │
          ▼
JSON response returned
          │
          ▼
Node.js renders prediction
          │
          ▼
User sees estimated selling price
```

## 🤖 Machine Learning Workflow
```text
Dataset
   │
   ▼
Data Cleaning
   │
   ▼
Exploratory Data Analysis (EDA)
   │
   ▼
Feature Engineering
   │
   ▼
Model Training
   │
   ▼
Model Evaluation
   │
   ▼
Model Serialization (.pkl)
   │
   ▼
FastAPI Deployment
   │
   ▼
Node.js Frontend Integration
```

## Model Performance
| Model | R² Score |
|---|---:|
| Linear Regression | 0.840 |
| Lasso Regression | 0.858 |
| Random Forest Regression | **0.960** |

Random Forest was selected because it achieved the highest R² score and captured non-linear relationships between vehicle features more effectively than Linear Regression and Lasso Regression.

## 📂 Project Structure
```text
PRICEPREDICTION/
├── .github/
│   └── workflows/
│       └── ci.yml
├── api/
│   ├── app.py
│   ├── car_prediction_model.pkl
│   ├── Dockerfile
│   └── requirements.txt
├── data/
│   └── car_data.csv
├── notebook/
│   └── price_prediction.ipynb
├── screenshots/
│   └── architecture-flow.png
│   └── home.PNG
│   └── prediction.PNG
├── web/
│   ├── public/
│   │   └── css/
│   │       └── styles.css
│   └── views/
│       └── index.ejs
│   ├── Dockerfile
│   ├── package-lock.json
│   ├── package.json
│   ├── server.js
├── .gitignore
├── docker-compose.yml
├── README.md
├── LICENSE
└── requirements.txt
```

## REST API
### GET /options

Returns dropdown values used by the web application.

**Response**

```json
{
  "Year": [2018, 2019, 2020],
  "Fuel_Type": [
    { "label": "Petrol", "value": 0 },
    { "label": "Diesel", "value": 1 }
  ]
}
```

---

### POST /predict
Predicts the selling price of a used car.

**Request**

```json
{
  "Year": 2018,
  "Present_Price": 7.0,
  "Kms_Driven": 50000,
  "Fuel_Type": 0,
  "Seller_Type": 1,
  "Transmission": 0,
  "Owner": 1
}
```

**Response**

```json
{
  "predicted_price": 4.18
}
```

## Installation
### Clone the repository

```bash
git clone https://github.com/JasmineThant/car-price-prediction.git
cd car-price-prediction-ml
```

## How to Run
### 1. Start the FastAPI backend

```bash
cd api
py -3.12 -m pip install -r requirements.txt
py -3.12 -m uvicorn app:app --reload
```

Open API docs:

```text
http://127.0.0.1:8000/docs
```

### 2. Start the Node.js web app

Open another terminal:

```bash
cd web
npm install
npm start
```

Open the web application:

```text
http://localhost:3000
```

## Run with Docker

```bash
docker compose up --build
```

Then open:

```text
http://localhost:3000
```

FastAPI docs:

```text
http://localhost:8000/docs
```
## Key Learnings
- Built an end-to-end ML application
- Compared multiple regression algorithms
- Exposed the model through a REST API
- Integrated Python ML with a Node.js frontend
- Containerized the application with Docker

## Future Improvements
- Deploy FastAPI backend on Render
- Deploy frontend on Vercel or Render
- Add database logging for predictions
- Add authentication
- Add automated model retraining pipeline
- Add model monitoring
- Add unit tests for API endpoints

## License
This project is licensed under the MIT License.
