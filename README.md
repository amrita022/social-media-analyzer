# 🚀 TrendAI — AI-Powered Social Media Trend Analyzer
### Social Media Analytics Lab — MERN + Python AI Project

---

## 1. Project Overview

TrendAI is a full-stack web application built with the MERN stack (MongoDB, Express, React, Node.js) and a Python FastAPI microservice. It scrapes live data from Reddit, HackerNews, and GitHub, analyzes sentiment, predicts future trends using machine learning, and provides content recommendations.

**Key Features:**
- Real-time data scraping from Reddit, HackerNews, and GitHub (no paid API keys required)
- AI trend prediction using Random Forest + Linear Regression ensemble (Python scikit-learn)
- Sentiment analysis using VADER with optional HuggingFace DistilBERT upgrade
- Smart content recommendations — best hashtags, post times, and content ideas
- JWT-based user authentication with bcrypt password hashing
- Analytics reports with JSON export

---

## 2. Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React.js + Tailwind CSS | UI, routing, responsive design |
| Charts | Recharts | Trend graphs, bar charts, pie charts |
| Backend | Node.js + Express.js | REST API server |
| Database | MongoDB Atlas + Mongoose | Data storage and queries |
| Auth | JWT + bcryptjs | Secure login, password hashing |
| AI Service | Python + FastAPI | ML predictions, sentiment analysis |
| ML Models | scikit-learn RandomForest | Trend forecasting |
| Sentiment | VADER Sentiment | Positive/neutral/negative scoring |
| Scraping | Axios + public APIs | Reddit, HackerNews, GitHub data |

---

## 3. Folder Structure

```
social-media-analyzer/
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.jsx                  ← Router + auth wrapper
│       ├── index.js                 ← React entry point
│       ├── index.css                ← Tailwind + global styles
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── MetricCard.jsx
│       │   └── TrendChart.jsx
│       ├── pages/
│       │   ├── LandingPage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx
│       │   ├── Dashboard.jsx
│       │   ├── PredictionsPage.jsx
│       │   ├── SentimentPage.jsx
│       │   └── ReportsPage.jsx
│       └── services/
│           ├── api.js               ← Axios + all API calls
│           └── AuthContext.js       ← Global auth state
│
├── server/
│   ├── server.js                    ← Entry point
│   ├── .env                         ← YOUR secrets (never commit)
│   ├── .env.example                 ← Template
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── trendController.js       ← Real scraper + AI calls
│   │   └── reportController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── trends.js
│   │   └── reports.js
│   ├── models/
│   │   ├── User.js
│   │   ├── TrendData.js
│   │   └── OtherModels.js
│   └── middleware/
│       └── authMiddleware.js        ← JWT verification
│
└── ai-service/
    ├── main.py                      ← FastAPI entry point
    ├── prediction_model.py          ← Random Forest forecasting
    ├── sentiment_analyzer.py        ← VADER sentiment
    ├── sample_dataset.json          ← Example data
    └── requirements.txt
```

---

## 4. Prerequisites

Install these before anything else:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18 or higher | https://nodejs.org |
| Python | v3.10 or higher | https://python.org |
| MongoDB Atlas | Free account | https://cloud.mongodb.com |
| VS Code | Any version | https://code.visualstudio.com |

> After installing Node.js, verify it works: open any terminal and type `node -v` and `npm -v` — both should print a version number.

---

## 5. MongoDB Atlas Setup (Free Database)

### Step 1 — Create account
- Go to https://cloud.mongodb.com and click **Try Free**
- Sign up with email → verify your email

### Step 2 — Create a free cluster
- Click **Create** → choose **M0 Free** tier
- Select AWS as provider, choose a region near you (e.g. Mumbai for India)
- Click **Create Deployment**

### Step 3 — Create database user
- When prompted, enter a username and password
- Write these down — you will need them in your `.env` file

> ⚠️ Use a simple password with no special characters like `@` or `/` — they can break the connection string.

### Step 4 — Allow network access
- In the left sidebar go to **Security → Network Access**
- Click **+ Add IP Address** → click **Allow Access from Anywhere** (sets 0.0.0.0/0)
- Click **Confirm**

### Step 5 — Get your connection string
- Go to **Database → Connect → Drivers** → select **Node.js**
- Copy the connection string:
```
mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### Step 6 — Edit the string
- Replace `<password>` with your actual password (remove the angle brackets)
- Add `/trendanalyzer` before the `?`
- Final result:
```
mongodb+srv://adminUser:MyPassword123@cluster0.xxxxx.mongodb.net/trendanalyzer?retryWrites=true&w=majority
```

---

## 6. Configure Your .env File

Open `server/.env` in VS Code and fill in all 4 values:

```env
MONGO_URI=mongodb+srv://yourUsername:yourPassword@cluster0.xxxxx.mongodb.net/trendanalyzer?retryWrites=true&w=majority

JWT_SECRET=trendai_jwt_secret_key_2025_your_project

PORT=5000

AI_SERVICE_URL=http://localhost:8000
```

> `JWT_SECRET` can be any long random string — just make something up.

> ⚠️ Never upload your `.env` file to GitHub. It contains your database password.

---

## 7. How to Run the Project

You need **3 terminal windows** open at the same time. Run them in this exact order.

---

### Terminal 1 — Backend (Node.js + Express)
> Run this first. Keep it open the whole time.

```bash
# Navigate to the server folder
cd Desktop\social-media-analyzer\social-media-analyzer\server

# Install all backend packages (first time only)
npm install

# Start the backend server
npm run dev
```

**You should see:**
```
🚀 Server running on http://localhost:5000
✅ MongoDB connected
```

---

### Terminal 2 — Python AI Service (FastAPI)
> Open a NEW terminal window. Keep it open the whole time.

```bash
# Navigate to the ai-service folder
cd Desktop\social-media-analyzer\social-media-analyzer\ai-service

# Create a virtual environment (first time only)
python -m venv venv

# Activate the virtual environment (Windows)
venv\Scripts\activate

# Activate the virtual environment (Mac/Linux)
# source venv/bin/activate

# Install Python packages (first time only)
pip install fastapi uvicorn pydantic numpy scikit-learn vaderSentiment requests

# Start the AI service
uvicorn main:app --reload --port 8000
```

**You should see:**
```
✅ Uvicorn running on http://0.0.0.0:8000
```

---

### Terminal 3 — Frontend (React + Tailwind)
> Open a THIRD terminal window.

```bash
# Navigate to the client folder
cd Desktop\social-media-analyzer\social-media-analyzer\client

# Install all frontend packages (first time only)
# This installs React, Tailwind, Recharts, Axios — everything
npm install

# Start the React app
npm start
```

**Browser opens automatically at:**
```
✅ http://localhost:3000
```

> 💡 `npm install` only needs to run once. After that, just use `npm run dev` and `npm start`.

---

## 8. Using the Application

| Step | What to do | What happens |
|------|-----------|-------------|
| 1 | Open http://localhost:3000 | Landing page loads |
| 2 | Click Sign up → create account | Account saved to MongoDB |
| 3 | Dashboard → click Fetch Live Data | Scrapes Reddit, HackerNews, GitHub |
| 4 | Watch hashtags appear in the table | Real data from the internet |
| 5 | Go to Predictions page | AI forecasts next 7 days |
| 6 | Go to Sentiment → type #AIRevolution | VADER scores positive/neutral/negative |
| 7 | Go to Reports → Generate Report | Pulls all data from MongoDB |
| 8 | Click Export as JSON | Downloads report file |

---

## 9. API Endpoints Reference

### Authentication (port 5000)

| Method | Endpoint | Auth Required | Description |
|--------|---------|--------------|-------------|
| POST | /api/auth/register | No | Register new user |
| POST | /api/auth/login | No | Login, get JWT token |
| GET | /api/auth/me | Yes | Get current user profile |

### Trends (port 5000)

| Method | Endpoint | Auth | Description |
|--------|---------|------|-------------|
| GET | /api/trends | Yes | Get all trends from MongoDB |
| GET | /api/trends/stats | Yes | Platform stats for metric cards |
| GET | /api/trends/history | Yes | Historical data for charts |
| POST | /api/trends/scrape | Yes | Scrape Reddit, HackerNews, GitHub |
| GET | /api/trends/predict | Yes | AI predictions (calls Python service) |
| GET | /api/trends/sentiment/:hashtag | Yes | Sentiment score for a hashtag |
| GET | /api/trends/recommendations | Yes | Content recommendations |

### Reports (port 5000)

| Method | Endpoint | Auth | Description |
|--------|---------|------|-------------|
| GET | /api/reports/generate | Yes | Generate full analytics report |

### Python AI Service (port 8000)

| Method | Endpoint | Description |
|--------|---------|-------------|
| GET | / | Health check |
| POST | /predict | 7-day trend prediction (Random Forest) |
| POST | /sentiment | Analyze text sentiment (VADER) |

---

## 10. MongoDB Collections

| Collection | Fields | Purpose |
|-----------|--------|---------|
| users | name, email, password, role, timestamps | Registered user accounts |
| trenddatas | hashtag, keyword, platform, frequency, likes, comments, shares, engagement, timestamp | Scraped social media data |
| predictionresults | hashtag, predictedReach[], confidence, algorithm | AI-generated 7-day forecasts |
| sentimentanalyses | hashtag, positive, neutral, negative, model, analyzedAt | Sentiment scores per hashtag |
| recommendations | userId, hashtags[], bestPostTime, contentIdeas[], platform | Content suggestions per user |

---

## 11. Real Data Sources

### Reddit (reddit.com/r/subreddit/hot.json)
- Subreddits scraped: technology, artificial, programming, worldnews, science
- Fetches top 5 hot posts per subreddit
- Collects: score (upvotes), comment count, upvote ratio
- No API key needed — uses public JSON endpoint

### HackerNews (hacker-news.firebaseio.com)
- Fetches top 8 stories from the official Firebase API
- Collects: score (points), comment count, story title
- Completely free and unlimited





