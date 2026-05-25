
EnergyIQ

AI-Based Traffic & Mobility Forecasting System

It is a production-grade full-stack platform designed for intelligent energy monitoring, forecasting, anomaly detection, optimization, simulation, reporting, and real-time analytics across smart buildings and industrial environments.

The platform combines a scalable FastAPI backend with a modern React frontend to deliver enterprise-grade energy intelligence and operational optimization.


---

Dataset Management

CSV/XLSX Upload

Dataset Validation

Dataset Preview

Bulk Energy Ingestion

Smart Data Cleaning

Invalid Row Handling



---

Forecasting Engine

AI-Based Energy Forecasting

Future Consumption Prediction

Confidence Intervals

Hourly Forecasting

Trend Analysis

Forecast Visualization



---

Anomaly Detection

Sudden Spike Detection

Sudden Drop Detection

Sensor Fault Detection

Z-Score Analytics

Severity Classification



---

Optimization Engine

Energy Saving Recommendations

Peak Load Reduction

Cost Optimization

Intelligent Suggestions



---

Simulation System

Scenario Simulations

Cost Impact Analysis

Energy Reduction Simulation

Interactive Simulation Graphs



---

Analytics Dashboard

Real-Time Metrics

Device Analytics

Forecast Analytics

Consumption Trends

Operational KPIs



---

Reports & Alerts

PDF Report Generation

Downloadable Reports

Real-Time Alerts

Forecast Alerts

Anomaly Alerts



---

Job Tracking

Dataset Jobs

Forecast Jobs

Report Jobs

Optimization Jobs

Real-Time Job Monitoring



---

Real-Time Features

WebSocket Monitoring

Live Dashboard Updates

Live Alerts

Real-Time Status



---

Tech Stack

Backend

FastAPI

PostgreSQL

SQLAlchemy Async

Alembic

AsyncPG

Pandas

NumPy

ReportLab

WebSockets



---

Frontend

React

Vite

Zustand

Axios

Recharts

Modern Glassmorphism UI



---

DevOps

Docker

Docker Compose

Redis



---

Project Structure

```
trafficmobility/  
│  
├── backend/  
│   ├── alembic/  
│   ├── app/  
│   │   ├── api/  
│   │   ├── core/  
│   │   ├── models/  
│   │   ├── schemas/  
│   │   ├── services/  
│   │   ├── websocket/  
│   │   └── main.py  
│   │  
│   ├── uploads/  
│   ├── reports/  
│   ├── requirements.txt  
│   └── Dockerfile  
│  
├── frontend/  
│   ├── src/  
│   │   ├── api/  
│   │   ├── components/  
│   │   ├── pages/  
│   │   ├── store/  
│   │   └── App.jsx  
│   │  
│   ├── package.json  
│   └── Dockerfile  
│  
├── docker-compose.yml  
├── .gitignore  
├── .dockerignore  
└── README.md
```


---

Local Development Setup

1. Clone Repository

git clone https://github.com/YOUR_USERNAME/trafficmobility.git  
cd backend


---

2. Backend Setup

Navigate to Backend

cd backend


---

Create Virtual Environment

Windows

py -3.11 -m venv venv  
venv\Scripts\activate

Linux/Mac

python3 -m venv venv  
source venv/bin/activate


---

Install Dependencies

pip install -r requirements.txt


---

Create PostgreSQL Database

Database Name:

trafficmobility_db;


---

Create .env

Inside:

backend/.env

Add:

DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/trafficmobility_db;
FRONTEND_URL=http://localhost:5173


---

Run Alembic Migrations

alembic upgrade head


---

Start Backend Server

uvicorn app.main:app --reload --port 9000

Backend:

http://localhost:9000

Swagger Documentation:

http://localhost:9000/docs


---

3. Frontend Setup

Open New Terminal

cd frontend


---

Install Dependencies

npm install


---

Start Frontend

npm run dev

Frontend:

http://localhost:5173


---

Docker Setup

Start Full Stack with Docker

docker compose up --build


---

API Modules

Dataset APIs

Upload Dataset

List Datasets

Preview Dataset


Forecast APIs

Generate Forecast

Forecast Points

Forecast Analytics


Anomaly APIs

Detect Anomalies

List Anomalies


Optimizer APIs

Generate Recommendations


Simulator APIs

Run Simulations


Analytics APIs

Overview Analytics

Device Analytics


Reports APIs

Generate PDF

Download Reports


Alerts APIs

List Alerts

Mark Read


Jobs APIs

List Jobs

Job Monitoring



---

Dataset Format

Required Columns

timestamp  
building_id  
device_id  
energy_kwh  
power_kw


---

Optional Columns

temperature_c  
humidity_pct  
occupancy  
device_type


---

Backend Testing Flow

1. Register/Login  
2. Upload datasets  
3. Preview datasets  
4. Generate forecasts  
5. Detect anomalies  
6. Generate recommendations  
7. Run simulations  
8. View analytics  
9. Generate reports  
10. Monitor alerts/jobs


---

Frontend Testing Flow

1. Login  
2. Upload datasets  
3. Preview datasets  
4. View dashboard analytics  
5. Generate forecasts  
6. Detect anomalies  
7. Generate recommendations  
8. Run simulations  
9. Generate reports  
10. Monitor jobs & alerts


---

Production Features

Async FastAPI Architecture

Production Folder Structure

Real-Time Monitoring

Proper Error Handling

Validation & Edge Cases

Dockerized Deployment

Scalable Backend Services

Interactive Modern UI

WebSocket Architecture

Analytics Pipeline



---

Future Improvements

Machine Learning Forecasting

Kafka Streaming

Celery Workers

Kubernetes Deployment

AI Recommendation Models

Multi-Tenant SaaS

Cloud Monitoring

Enterprise RBAC



---

Screenshots

Add screenshots here:

screenshots/

Recommended:

Dashboard

Forecast

Analytics

Optimizer

Anomalies

Simulator



---