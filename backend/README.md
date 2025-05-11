# Happy Tail Reminders Backend

## Overview
This is the backend API for the Happy Tail Reminders app, built with FastAPI. It provides endpoints for authentication, pets, nutrition, appointments, forum, service providers, Google Maps (stub), and product search (Chewy/Amazon stub).

---

## Local Development (with SQLite)

1. **Create and activate a virtual environment:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```
2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```
3. **Create a `.env` file:**
   ```env
   DATABASE_URL=sqlite:///./happytails.db
   SECRET_KEY=your_dev_secret_key
   ```
4. **Run the server:**
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
5. **Access API docs:**
   - http://localhost:8000/api/docs

---

## Production Deployment (with Docker & PostgreSQL)

1. **Copy `.env.example` to `.env` and edit as needed:**
   ```bash
   cp .env.example .env
   # Edit DATABASE_URL and SECRET_KEY as needed
   ```
2. **Build and run with Docker Compose:**
   ```bash
   docker-compose up --build
   ```
3. **Access API docs:**
   - http://localhost:8000/api/docs

---

## Environment Variables
- `DATABASE_URL`: PostgreSQL (prod) or SQLite (dev) connection string
- `SECRET_KEY`: Secret for JWT/authentication

---

## Endpoints Overview
- `/api/v1/auth/` — Register, login, user info
- `/api/v1/pets/` — CRUD pets
- `/api/v1/nutrition/` — CRUD nutrition
- `/api/v1/appointments/` — CRUD appointments
- `/api/v1/forum/` — Forum posts/comments
- `/api/v1/service-providers/` — List/search providers
- `/api/v1/maps/nearby-vets` — Find vets (Google Maps stub)
- `/api/v1/products/search` — Find food (Chewy/Amazon stub)

---

## Troubleshooting
- If you see `Address already in use`, kill the process on port 8000:
  ```bash
  lsof -ti:8000 | xargs kill
  ```
- If you see import errors, check your virtual environment and dependencies.
- For production, ensure your PostgreSQL server is running and credentials match your `.env`.

---

## Contributing & Support
Open issues or PRs for bugs, features, or questions. For production deployment help, contact the maintainer.