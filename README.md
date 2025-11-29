# MERN Airtable-Connected Dynamic Form Builder

This repository contains a minimal but functional MERN project scaffold that implements:
- Airtable OAuth (skeleton)
- Form builder saved to MongoDB
- Conditional logic function and tests
- Save responses to Airtable (best-effort) and MongoDB
- Webhook endpoint to keep DB in sync (skeleton)

## Quick start (local)
- Backend:
  - cd backend
  - cp .env.example .env  (fill values)
  - npm install
  - npm run dev

- Frontend:
  - cd frontend
  - cp .env.example .env
  - npm install
  - npm start

## Structure
- backend/: Express server, Mongoose models, controllers, webhook handler
- frontend/: React app with minimal pages (Login, FormBuilder, FormViewer, Responses list)
- README includes further implementation notes. This is scaffold code meant for interview demonstration.

## Notes
- Replace Airtable OAuth credentials and follow Airtable docs for correct OAuth/token exchange.
- In production, never return raw OAuth tokens to the client. Use secure server-side sessions/JWT.
- Webhook and OAuth endpoints will require public HTTPS endpoints (use ngrok for local testing).
