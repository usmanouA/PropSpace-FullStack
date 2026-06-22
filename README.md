# PropSpace — Full Stack Property Listing Application

A full-stack property listing app built with React (Vite), Node.js, Express and MongoDB.

## Features
- User authentication
- Create, read, update, delete property listings
- Image upload support
- Responsive frontend UI

## Prerequisites
- Node.js (v16+)
- npm or yarn
- MongoDB (local or Atlas)

## Environment
Create an `.env` file in `backend/` with values for:

- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — JSON Web Token secret
- Any other variables used by your backend

## Run locally
Backend
```
cd backend
npm install
# start with node directly or use npm script if defined
node server.js
# or
npm run start
```

Frontend
```
cd frontend
npm install
npm run dev
# build for production
npm run build
```

Run both services concurrently (example using two terminals). Adjust commands if you use a process manager.

## Deployment
- Build the frontend (`npm run build`), serve static files from `frontend/dist` or deploy frontend to static hosting.
- Host the backend on a Node-capable host and set environment variables.

## Notes
- This repo intentionally includes build artifacts and environment files per project submission instructions.

## Contact
Author: usmanouA — usmanoua1@gmail.com
