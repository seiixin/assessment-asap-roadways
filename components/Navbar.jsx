'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';

const Navbar = () => {
  const router = useRouter();
  
  const handleLogout = async () => {
    try {
      // In Next.js, API routes are usually relative or absolute
      await axios.post('/api/auth/logout');
      localStorage.removeItem('user');
      router.push('/auth/login');
    } catch (error) {
      console.error('Logout failed', error);
      // Even if API fails, we should clear client state
      localStorage.removeItem('user');
      router.push('/auth/login');
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <div className="flex items-center space-x-6">
        <Link href="/" className="text-xl font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
          AssessmentApp
        </Link>
      </div>
      <div>
        <button 
          onClick={handleLogout} 
          className="text-sm font-medium text-gray-500 hover:text-red-600 transition-colors"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
