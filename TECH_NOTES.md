# TECH_NOTES.md

## Overview
This is a Proof-of-Concept (POC) Customer Portal built using **Next.js (App Router)** for the frontend and **Express.js** for the backend, integrated with a MySQL database.

## Architecture
- **Frontend**: Next.js (v15+) using the App Router (`app/`).
  - Handles UI rendering, client-side routing, and API consumption.
  - Proxies API requests to the Express backend via `next.config.js`.
- **Backend**: Express.js server (`src/server.js`).
  - REST API endpoints for Authentication, Bookings, and ServiceM8 integration.
  - **ORM**: Sequelize for MySQL database interaction.
- **Database**: MySQL.
  - Stores Users, Bookings, Messages, and ServiceM8 sync records.

## Key Decisions & Assumptions
1.  **Next.js + Express**: 
    - Used Next.js for its modern React features and routing.
    - Used Express.js for the backend to strictly adhere to the requirement of "Backend must be implemented using Express.js".
    - `concurrently` is used to run both servers simultaneously during development.
2.  **ServiceM8 Integration**:
    - The code is structured to fetch data from the ServiceM8 API.
    - *Assumption*: Since valid OAuth/Basic Auth credentials were not provided, the actual HTTP call is simulated/mocked within the controller to demonstrate the integration pattern (fetch -> sync -> save to DB).
3.  **Authentication**:
    - Implemented a basic JWT-like flow (mocked token) with email/phone lookup.
    - *Assumption*: Security is relaxed for this POC (no password hashing, simple lookup).

## Improvements
- **Security**: Implement real JWT validation and password hashing (bcrypt).
- **ServiceM8**: Replace the mock data generator with actual `axios.get()` calls using real API credentials.
- **Validation**: Add request validation (e.g., using `joi` or `zod`).

## AI Usage
- AI was used to scaffold the initial project structure, generate Sequelize models, and convert the original Vite setup to Next.js.
- AI helped write the boilerplate code for the Express controllers.

## Setup Instructions
1.  Install dependencies: `npm install`
2.  Configure Database: Ensure MySQL is running locally (User: `root`, No Password).
3.  Seed Database: `npm run seed`
4.  Run Development Server: `npm run dev`
    - Frontend: http://localhost:3000
    - Backend: http://localhost:5000
