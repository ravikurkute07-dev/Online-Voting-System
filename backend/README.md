# Online Voting Backend

This backend is built with Node.js, Express, and MongoDB.

## Setup

1. Copy `.env.example` to `.env`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `POST /api/auth/register` - register a new user
- `POST /api/auth/login` - login and receive a JWT
- `GET /api/polls` - list all polls
- `GET /api/polls/:id` - get poll details
- `POST /api/polls` - create a poll (admin only)
- `POST /api/polls/:id/vote` - cast a vote (authenticated voters)
- `PATCH /api/polls/:id/close` - close a poll (admin only)

## Notes

- The backend expects a `Bearer <token>` Authorization header for protected routes.
- Set `FRONTEND_URL` in `.env` to allow CORS from the React app.
