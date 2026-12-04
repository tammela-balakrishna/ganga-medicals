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


## Password-reset email

Django sends reset emails for this app. Set `FRONTEND_URL` to the storefront URL
and `DEFAULT_FROM_EMAIL` to the sender name and address shown in
`.env.example`. For Gmail SMTP, use the mailbox's Google App Password as
`EMAIL_HOST_PASSWORD` in your hosting provider's environment settings.

Use SSL on port 465 or STARTTLS on port 587. Enable only one of
`EMAIL_USE_SSL` and `EMAIL_USE_TLS`. The Render Free web service blocks
outbound SMTP on both ports. Live password-reset email on this plan requires
an HTTPS email provider instead of Gmail SMTP.
