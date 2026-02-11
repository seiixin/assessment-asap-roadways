import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import '../css/app.css';

import Login from './Pages/Auth/Login';
import Logout from './Pages/Auth/Logout';
import Dashboard from './Pages/User/Dashboard';
import Bookings from './Pages/User/Bookings';
import BookingDetails from './Pages/User/BookingDetails';
import BookingMessages from './Pages/User/BookingMessages';
import BookingFiles from './Pages/User/BookingFiles';
import BookingSync from './Pages/ServiceM8/BookingSync';
import SaveMessage from './Pages/Database/SaveMessage';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/auth/login" replace />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/logout" element={<Logout />} />
        
        {/* Protected Routes (In a real app, wrap these in a PrivateRoute component) */}
        <Route path="/auth/me" element={<Dashboard />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/bookings/:id" element={<BookingDetails />} />
        <Route path="/bookings/:id/messages" element={<BookingMessages />} />
        <Route path="/bookings/:id/files" element={<BookingFiles />} />
        <Route path="/serviceM8/bookings/:id" element={<BookingSync />} />
        <Route path="/database/saveMessage" element={<SaveMessage />} />
      </Routes>
    </Router>
  );
};

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);
