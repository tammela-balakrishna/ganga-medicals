# Ganga Medicals - Backend

This folder contains the Django + DRF backend for Ganga Medicals.

Quick start:

1. Create virtualenv and install:

```bash
python -m venv .venv
source .venv/Scripts/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

2. Create `.env` from `.env.example` and set DB credentials and Razorpay keys.

3. Run migrations and create superuser:

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

API endpoints:
- `POST /api/auth/token/` - login (SimpleJWT)
- `POST /api/payments/create-order/` - create razorpay order (authenticated)
- `POST /api/payments/verify/` - verify payment signature
- `GET /api/products/` - products
- `GET /api/orders/` - orders

