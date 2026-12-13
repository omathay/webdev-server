# Kambaz Quizzes (Server)

API for the Kambaz final project, CS 4550 Web Development, by Owen Mathay (Section 01).

- Live API: https://webdev-server-2-6z8p.onrender.com
- Client repo: https://github.com/omathay/webdev-client/tree/final-project

**Stack:** Node / Express, MongoDB / Mongoose

## Run locally
```bash
npm install
npm run dev
```
Create `.env` with:
```
DATABASE_CONNECTION_STRING=mongodb://127.0.0.1:27017/kambaz
CLIENT_URL=http://localhost:3000
SERVER_ENV=development
```