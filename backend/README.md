# Ganga Medicals - Backend

This folder contains the Django + DRF backend for Ganga Medicals.

Quick start:

1. Create virtualenv and install:

```bash
python -m venv .venv
source .venv/bin/activate  # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

2. Copy `.env.example` to `.env`. Local development uses SQLite by default. Set `DATABASE_URL` to use PostgreSQL.

3. Run migrations and create superuser:

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

API endpoints:
- `POST /api/auth/token/` - login (SimpleJWT)
- `GET /api/products/` - products
- `GET /api/orders/` - orders

