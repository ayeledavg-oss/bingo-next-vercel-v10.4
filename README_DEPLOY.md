
Deployment notes:

- After deploy, set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY in Vercel env settings.
- Call `POST /api/admin/seed` once to create collections if you didn't seed via console.
- Use admin panel to force-start games via /api/admin/force_start (button included in admin UI).
- API-only pattern prevents App Check blocking because server functions use Admin SDK.
