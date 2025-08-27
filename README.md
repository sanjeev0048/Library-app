# Library App (Simple Full-stack)

## Overview
This is a minimal library application with a Node.js + Express backend and a static frontend. The backend stores data in `books.json` (a simple file DB).

## Run locally
1. Install dependencies: `npm install`
2. Start server: `npm start`
3. Open http://localhost:3000

## API
- GET /api/books
- POST /api/books  (JSON body: { title, author, year })
- PUT /api/books/:id (JSON body with fields to update)
- DELETE /api/books/:id

## Notes
- This is a lightweight demo. For production, use a proper DB (SQLite/Postgres), validation, and authentication.
