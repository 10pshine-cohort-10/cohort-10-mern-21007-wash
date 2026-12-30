# Notes App

A full-stack notes application built with the MERN stack. Create an account to keep your notes in one place, organize them with tags, and quickly find notes with search.

## Features

- Sign up and log in with an account
- Create and edit notes with rich-text content
- Add tags to notes
- Pin important notes
- Search notes by title or content
- Keep notes associated with the signed-in user

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens

## Requirements

- Node.js and npm
- A MongoDB database, local or hosted

## Getting started

### 1. Configure the backend

In `backend/`, create a `.env` file:

```env
PORT=8000
MONGO_DB_URL=mongodb://127.0.0.1:27017/notes-app
ACCESS_TOKEN_SECRET=replace-this-with-a-long-random-secret
```

Use your MongoDB connection string for `MONGO_DB_URL`. Set `ACCESS_TOKEN_SECRET` to a private, randomly generated value.

Install dependencies and start the API:

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:8000`. The `/` endpoint returns a simple server status response.

### 2. Configure the frontend

In `frontend/notes-app/`, create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000
```

In a second terminal, install dependencies and start the frontend:

```bash
cd frontend/notes-app
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## API routes

All note routes and `GET /get-user` require a bearer token. The frontend attaches the token after login.

| Method   | Route                           | Description                      | Authentication |
| -------- | ------------------------------- | -------------------------------- | -------------- |
| `POST`   | `/create-account`               | Create an account                | No             |
| `POST`   | `/login`                        | Log in                           | No             |
| `GET`    | `/get-user`                     | Get the current user             | Yes            |
| `POST`   | `/add-note`                     | Create a note                    | Yes            |
| `GET`    | `/get-all-notes`                | List the current user's notes    | Yes            |
| `GET`    | `/search-notes?query=...`       | Search notes by title or content | Yes            |
| `PUT`    | `/edit-note`                    | Update a note                    | Yes            |
| `PUT`    | `/update-note-isPinned/:noteId` | Pin or unpin a note              | Yes            |
| `DELETE` | `/delete-note/:noteId`          | Delete a note                    | Yes            |

## Tests and production build

Run the backend tests:

```bash
cd backend
npm test
```

Run the frontend tests:

```bash
cd frontend/notes-app
npm test
```

Build the frontend for production:

```bash
cd frontend/notes-app
npm run build
```

## Project structure

```text
backend/             Express API, MongoDB models, and backend tests
frontend/notes-app/  React application
```
