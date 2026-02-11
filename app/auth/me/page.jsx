'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../../../components/Layout';

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get('/api/auth/me');
        setUser(response.data);
      } catch (error) {
        console.error('Error fetching user', error);
      }
    };
    fetchUser();
  }, []);

  if (!user) return (
    <Layout>
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h2>
      <div className="bg-white overflow-hidden shadow-lg rounded-xl divide-y divide-gray-200">
        <div className="px-6 py-6 sm:px-8">
          <h3 className="text-xl leading-6 font-semibold text-gray-900">
            User Profile
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-gray-500">
            Personal details and application status.
          </p>
        </div>
        <div className="px-6 py-6 sm:p-8">
          <dl className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">
                Full name
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                {user.name}
              </dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">
                Email address
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                {user.email}
              </dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">
                Phone number
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                {user.phone}
              </dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">
                User ID
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                #{user.id}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
