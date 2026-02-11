# Full Stack Assessment Project

This project is a full-stack application built with React (Frontend) and Express/Node.js (Backend), using MySQL as the database.

## 🚀 Features

*   **Authentication**: Login/Logout functionality (Mock JWT).
*   **Bookings Management**: View list, details, and files associated with bookings.
*   **Messaging**: Send messages related to bookings.
*   **ServiceM8 Integration**: Sync booking status with external ServiceM8 data.
*   **Database Persistence**: All data is stored in a local MySQL database.
*   **API Documentation**: Swagger UI integrated.

## 🛠️ Tech Stack

*   **Frontend**: React, Vite, Tailwind CSS, Axios, React Router.
*   **Backend**: Node.js, Express.js.
*   **Database**: MySQL, Sequelize ORM.
*   **Documentation**: Swagger (OpenAPI).

## 📋 Prerequisites

*   Node.js installed.
*   MySQL Server installed and running (e.g., via XAMPP).

## ⚙️ Installation & Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Database Configuration**:
    *   Ensure your MySQL server is running on `localhost` port `3306`.
    *   Default config assumes user `root` with no password.
    *   To change credentials, edit `src/config/database.js`.

3.  **Seed Database**:
    *   Populate the database with initial dummy data.
    ```bash
    npm run seed
    ```

## 🏃‍♂️ Running the Application

You need to run both the backend server and the frontend development server.

1.  **Start Backend Server**:
    ```bash
    npm start
    ```
    *   Runs on: `http://localhost:3000`
    *   Swagger Docs: `http://localhost:3000/api-docs`

2.  **Start Frontend Server**:
    *   Open a new terminal.
    ```bash
    npm run dev
    ```
    *   Runs on: `http://localhost:5173`

## 🧪 API Documentation

The API is fully documented using Swagger.
Once the backend is running, visit:
**[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**

## 📂 Project Structure

*   `src/`: Backend source code (Controllers, Models, Routes).
*   `resources/js/`: Frontend source code (React Pages, Components).
*   `resources/css/`: Tailwind CSS configuration.
*   `seed.js`: Database seeding script.

## 👤 Default Login

You can log in with the seeded user:
*   **Email**: `user@example.com`
*   **Phone**: `1234567890`
