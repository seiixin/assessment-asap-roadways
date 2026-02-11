# Customer Portal MVP

A minimal Customer Portal POC using Next.js, Express.js, and MySQL.

## Prerequisites
- Node.js (v18+)
- MySQL Server

## Setup

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Database Setup**
    - Ensure MySQL is running on `localhost:3306`.
    - Default config expects User: `root`, Password: `` (Empty).
    - To change this, edit `src/config/database.js`.

3.  **Seed Data**
    Populate the database with test users and bookings:
    ```bash
    npm run seed
    ```

4.  **Run Application**
    Start both Frontend (Next.js) and Backend (Express):
    ```bash
    npm run dev
    ```

## Access
- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000](http://localhost:5000)

## Features
- **Login**: Use `user@example.com` / `1234567890`.
- **Bookings**: View list and details.
- **Messages**: Send messages (persisted to MySQL).
- **ServiceM8**: Simulates fetching job data from ServiceM8.
