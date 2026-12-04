# Ganga Medicals

Monorepo with `backend/` (Django + DRF) and `frontend/` (Vite + React + Tailwind).

## Prerequisites
- Python 3.12+
- Node 20+
- PostgreSQL for production or local parity. Local development defaults to SQLite.
- (Optional) Docker

## Backend setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env
# Set DATABASE_URL to use PostgreSQL instead of SQLite.
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Default API base: `http://localhost:8000/api`

## Frontend setup

```bash
cd frontend
npm ci
# Set VITE_API_URL in frontend/.env to override the local API URL.
npm run dev
```

## Notes
- Local password reset emails print to the Django console when SMTP is unconfigured.
- JWT auth endpoints: `/api/auth/token/` and `/api/auth/token/refresh/`

