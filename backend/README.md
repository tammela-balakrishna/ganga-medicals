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

## Staged Supabase Auth rollout

Keep email confirmation enabled in Supabase and configure custom SMTP there.
Set the Site URL to `https://gangamedicals.vercel.app` and allow exactly
`https://gangamedicals.vercel.app/login` and
`https://gangamedicals.vercel.app/reset-password` as redirects.

- Run the Django migration before enabling the new sign-in flow.
- Set `SUPABASE_AUTH_URL` and `SUPABASE_PUBLISHABLE_KEY` on the API.
  Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to the matching
  values for the frontend. Use only the publishable key in the browser.
- Django still assigns and enforces roles. Existing users can select **Existing
  username** to keep their Django sign-in during the rollout. Django will never
  transfer an existing role or order history based on an email match alone.
  Existing accounts need a separate verified linking step.
- Verify signup confirmation, reset email delivery, and existing staff sign-in
  with test accounts before enabling the flow in production.
