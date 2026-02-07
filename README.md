# 🛍️ Shopper Intelligence Hackathon Dashboard

## Problem
Understand shopper behavior, uncover affinities, and translate insights into actionable merchandising decisions.

## Solution
We built an explainable, behavior-driven segmentation framework that:
- Discovers shopper personas
- Explains why personas exist
- Maps personas to business actions
- Estimates potential revenue uplift
- Provides an interactive React dashboard

## Project Structure
```
shopper-persona-hackathon/
├── backend/                 # Flask API server
│   ├── app.py               # Main Flask application
│   └── requirements.txt     # Python dependencies
├── frontend/               # React dashboard
│   ├── public/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── api/            # API integration
│   │   ├── styles/         # CSS/Tailwind styles
│   │   ├── App.js          # Main React app
│   │   └── index.js        # Entry point
│   ├── package.json        # Node dependencies
│   └── tailwind.config.js  # Tailwind configuration
├── notebooks/              # Jupyter analysis
│   └── shopper_analysis.ipynb
├── data/                   # CSV data files
└── README.md
```

## Features
- **Interactive Dashboard**: Modern React frontend with Tailwind CSS
- **Segment Selection**: Dynamic customer segment filtering
- **Persona Profiles**: Detailed persona information and insights
- **Analytics Dashboard**: Spend analysis, lift metrics, and KPIs
- **Merchant Actions**: Actionable recommendations for each segment
- **Responsive Design**: Works on desktop and mobile devices

## Technology Stack
- **Backend**: Flask, pandas, flask-cors
- **Frontend**: React, Tailwind CSS, Recharts, Lucide React
- **Data**: CSV files with customer segmentation data

## How to Run

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints
- `GET /api/segments` - Get all customer segments
- `GET /api/personas` - Get all persona profiles
- `GET /api/analytics` - Get analytics data
- `GET /api/spend-data` - Get spend by category
- `GET /api/lift-data` - Get lift analysis
- `GET /api/merch-playbook` - Get merchant actions
- `GET /api/dashboard-summary` - Get dashboard summary

## Key Insights
- Discount sensitivity and purchase frequency drive behavior
- Recency is a strong churn indicator
- Persona-based actions enable targeted interventions

## Ethics
Personas are derived from behavioral data only to minimize bias.
