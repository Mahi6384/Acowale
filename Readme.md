# Acowale

This is a full-stack application with a React (Vite) frontend and an Express (Node.js) backend.

## Project Structure

- `apps/frontend`: React application built with Vite.
- `apps/backend`: Node.js/Express server using Prisma ORM.

## Prerequisites

- Node.js installed on your machine.
- PostgreSQL (or your database of choice, configured in the backend `.env`).

## Setup Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd apps/backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   - Copy `.env.example` to `.env`.
   - Update the `DATABASE_URL` with your database credentials.
4. Initialize your database using Prisma (if applicable):
   ```bash
   npx prisma db push
   # or
   npx prisma migrate dev
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   The API will be available at `http://localhost:4000` (or the PORT defined in your `.env`).

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd apps/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables (if any):
   - Copy `.env.example` to `.env`.
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The frontend app will open in your browser (typically `http://localhost:5173`).

## Usage & Available Routes

### Frontend 
- **`/` (Home)**: The main user-facing feedback form.
- **`/admin`**: The dashboard where administrators can view submitted feedback.

### Backend API
- **`GET /api/health`**: Health check to verify the API is running.
- **`/api/*`**: Endpoints for handling feedback submissions and retrieval.

## Deployment Notes

- **Frontend**: Deployed on Vercel. 
  - *Note:* We use `vercel.json` with a rewrite rule to redirect all routes to `index.html` so that React Router can handle paths like `/admin` correctly.
- **Backend**: Deployed on Render. 
  - Be sure to set up the appropriate environment variables (`DATABASE_URL`, `PORT`, etc.) in the Render dashboard.
