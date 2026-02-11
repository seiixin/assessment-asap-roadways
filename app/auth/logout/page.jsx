'use client';

import React, { useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Layout from '../../../components/Layout';

const Logout = () => {
  const router = useRouter();

  useEffect(() => {
    const performLogout = async () => {
      try {
        await axios.post('/api/auth/logout');
        localStorage.removeItem('user');
        router.push('/auth/login');
      } catch (error) {
        console.error('Logout failed', error);
      }
    };
    
    performLogout();
  }, [router]);

  return (
    <Layout>
      <div className="flex flex-col items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
        <h2 className="text-xl font-semibold text-gray-700">Logging out...</h2>
      </div>
    </Layout>
  );
};

export default Logout;
