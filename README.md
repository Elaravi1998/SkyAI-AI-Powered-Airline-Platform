# Lufthansa-Inspired AI-Powered Airline Platform

An educational, Lufthansa-inspired full-stack web platform combining a **React** frontend, a **Django REST Framework** backend, an **SQLite local database** (with production PostgreSQL configuration for Render), and an **AI/RAG Travel Assistant** featuring airline policy grounding, deterministic flight recommendation, and flight disruption alert services.

> **Disclaimer**: This is an educational demonstration project inspired by the Lufthansa website. It is not an official Lufthansa internal system and uses sample demo data and public policy rules.

---

## 🌟 Features

- **Flight Search & Booking**: Real-time searching by origin, destination, departure date, and travel class.
- **RESTful CRUD APIs**: Comprehensive endpoints for Flights, Bookings, Passengers, and Airports using Django REST Framework.
- **RAG Airline Policy Assistant (`/api/ai/chat/`)**: Grounded policy Q&A for baggage allowance, cancellations, refunds, flight rebooking, layovers, and travel documents with source citations.
- **AI Flight Recommendation (`/api/ai/recommend/`)**: Evaluates candidate flights via a deterministic scoring engine paired with LLM explanation generation.
- **AI Flight Disruption Assistant (`/api/ai/flight-alert/`)**: Provides real-time status alerts and travel advisories for delayed or boarding flights.
- **AI Tool Calling Architecture**: Structured read-only tools (`search_flights`, `get_flight_status`, `lookup_booking`, `search_policy_rag`, `get_airport_info`).
- **Database Flexibility**: Zero local database installation (uses Django's built-in **SQLite** locally) with automatic `DATABASE_URL` switching for **PostgreSQL** in production on Render.

---

## 🏗 System Architecture

```text
                                 USER
                                  │
                                  ▼
                         ┌─────────────────┐
                         │  React Frontend │
                         │     (Vercel)    │
                         └────────┬────────┘
                                  │
                                  │ HTTPS REST API
                                  ▼
                       ┌──────────────────────┐
                       │ Django REST Backend  │
                       │       (Render)       │
                       └──────────┬───────────┘
                                  │
           ┌──────────────────────┼────────────────────────┐
           │                      │                        │
           ▼                      ▼                        ▼
       CRUD APIs             AI Services                Database
  (Flights/Bookings)              │             (SQLite Local / PostgreSQL Prod)
                ┌─────────────────┼──────────────────┐
                │                 │                  │
                ▼                 ▼                  ▼
          RAG Policy Engine   AI Recommendation  Disruption Assistant
                │                 │                  │
                ▼                 ▼                  ▼
          Vector Search    Deterministic Score     Flight Status
                │                 │
                └────────┬────────┘
                         │
                         ▼
                     LLM Engine
                         │
                         ▼
                   Grounded Response
```

---

## 📂 Project Folder Structure

```text
lufthansaairvoice/
├── frontend/                     # React Frontend App
│   ├── package.json
│   ├── public/
│   ├── src/
│   │   ├── components/           # Existing & AI UI Components
│   │   ├── pages/                # Route pages
│   │   ├── services/             # API Services (flight, booking, ai)
│   │   └── App.js
│   └── vercel.json
│
├── backend/                      # Django REST Backend
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── db.sqlite3                # Local SQLite Database
│   ├── Procfile
│   ├── render.yaml
│   │
│   ├── config/                   # Django settings & URLs
│   │   ├── settings.py
│   │   └── urls.py
│   │
│   ├── flights/                  # Flights, Bookings & Passengers App
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── tests.py
│   │
│   └── ai/                       # AI, RAG & Tool Calling App
│       ├── rag/                  # RAG Engine & Policy Documents
│       ├── recommendation/       # Deterministic Ranking Engine
│       ├── disruption/           # Flight Alert Assistant
│       ├── tools/                # AI Tool Calling Registry
│       ├── views.py
│       └── tests.py
│
├── .gitignore
└── README.md
```

---

## 🛠 Local Setup Instructions

### 1. Backend Setup (Django)

No separate database installation (PostgreSQL/MySQL/MongoDB) is required locally.

```bash
# Navigate to backend directory
cd backend

# Create Python virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
.\venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install requirements
pip install -r requirements.txt

# Create environment file
copy .env.example .env

# Run database migrations
python manage.py makemigrations
python manage.py migrate

# Seed sample data (Airports, Flights, Bookings)
python manage.py seed_data

# Run unit tests
python manage.py test

# Start Django backend server
python manage.py runserver 8000
```
The Django REST API will be active at `http://127.0.0.1:8000/api/`.

---

### 2. Frontend Setup (React)

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install node dependencies
npm install

# Start local React development server
npm start
```
The frontend will run at `http://localhost:3000/`.

---

## 📊 Database Strategy

| Environment | Database | Configuration |
|---|---|---|
| **Local Development** | **SQLite** (`backend/db.sqlite3`) | Default built-in Django SQLite engine |
| **Production (Render)** | **PostgreSQL** | Controlled automatically via `DATABASE_URL` env variable |

---

## 🔗 Key API Endpoints

### CRUD Endpoints
- `GET /api/airports/` — List all airports
- `GET /api/flights/` — Search & filter flights (`?origin=Chennai&destination=Frankfurt`)
- `POST /api/flights/` — Create new flight record
- `GET /api/bookings/` — List bookings (`?email=user@example.com`)
- `POST /api/bookings/` — Create booking record
- `GET /api/bookings/lookup/?ref=LH-XXXXXX` — Lookup booking details

### AI Endpoints
- `POST /api/ai/chat/` — RAG Airline Policy Chat (`{"message": "What is the baggage allowance?"}`)
- `POST /api/ai/recommend/` — AI Flight Recommendation (`{"origin": "Chennai", "destination": "Frankfurt", "preference": "cheapest"}`)
- `POST /api/ai/flight-alert/` — Flight Disruption Advisory (`{"flight_number": "LH759"}`)
- `GET /api/ai/tools/` — List available AI agent tools

---

## 🚀 Production Deployment

### Frontend → Vercel
1. Set Vercel Root Directory to `frontend`.
2. Add Environment Variable:
   ```text
   REACT_APP_API_URL=https://<your-render-backend-name>.onrender.com/api
   ```
3. Deploy!

### Frontend → Netlify
1. Connect repository or select directory `frontend`.
2. Build Command: `npm run build`
3. Publish Directory: `build` (or `frontend/build`)
4. Add Environment Variable under Site Settings:
   ```text
   REACT_APP_API_URL=https://<your-render-backend-name>.onrender.com/api
   ```
5. SPA routing configuration is pre-configured via `public/_redirects` and `netlify.toml` (`/*  /index.html  200`).
6. Deploy!

### Backend → Render
1. Set Render Root Directory to `backend`.
2. Connect PostgreSQL database via standard Render Environment Variable `DATABASE_URL`.
3. Build Command: `pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate && python manage.py seed_data`
4. Start Command: `gunicorn config.wsgi:application`
5. Deploy!

