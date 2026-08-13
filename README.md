# Ganga Medicals

Monorepo with `backend/` (Django + DRF) and `frontend/` (Vite + React + Tailwind).

## Prerequisites
- Python 3.10+
- Node 18+
- PostgreSQL
- (Optional) Docker

## Backend setup

```bash
cd backend
python -m venv .venv
. .venv/Scripts/activate   # Windows
pip install -r requirements.txt
cp .env.example .env
# edit .env with DB and Razorpay credentials
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Default API base: `http://localhost:8000/api`

## Frontend setup

```bash
cd frontend
npm install
# create .env with VITE_API_URL=http://localhost:8000/api
npm run dev
```

## Notes
- JWT auth endpoints: `/api/auth/token/` and `/api/auth/token/refresh/`
- Razorpay order creation: `POST /api/payments/create-order/` (authenticated)
- Payment verify: `POST /api/payments/verify/`

