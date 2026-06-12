# MERN Auth System

A MERN stack authentication app with secure registration, login, logout, protected routes, and role-based access control.

## Folder Name

Use this as your VS Code root folder:

```text
mern-auth-system
```

## Stack

- MongoDB + Mongoose
- Express + Node.js
- React + Vite
- JWT sessions stored in HTTP-only cookies
- bcrypt password hashing

## Quick Start

1. Copy the server environment file:

   ```bash
   copy server\.env.example server\.env
   ```

2. Update `server/.env` with your MongoDB connection string and JWT secret.

3. Install dependencies from the project root:

   ```bash
   npm install
   ```

4. Run both apps:

   ```bash
   npm run dev
   ```

5. Open the React app:

   ```text
   http://localhost:5173
   ```

The API runs at `http://localhost:5000`. In development, the React app sends API requests through Vite at `/api`, so login cookies work cleanly from `http://localhost:5173`.

## API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/users/profile`
- `GET /api/users/admin`

## Admin Role

New accounts are created with the `user` role. To make a user an admin, update the document in MongoDB:

```js
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```
