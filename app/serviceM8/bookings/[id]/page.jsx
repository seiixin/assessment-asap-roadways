'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Layout from '../../../components/Layout';

const BookingSync = () => {
  const { id } = useParams();
  const [serviceM8Data, setServiceM8Data] = useState(null);

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      try {
        const response = await axios.get(`/api/serviceM8/bookings/${id}`);
        setServiceM8Data(response.data);
      } catch (error) {
        console.error('Error fetching ServiceM8 data', error);
      }
    };
    fetchData();
  }, [id]);

  if (!serviceM8Data) return (
    <Layout>
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">ServiceM8 Booking Sync</h2>
        <Link href={`/bookings/${id}`} className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
          &larr; Back to Booking
        </Link>
      </div>

      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6 bg-gray-50 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            External Booking Details
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Synced from ServiceM8 platform.
          </p>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">
                ServiceM8 ID
              </dt>
              <dd className="mt-1 text-sm text-gray-900 font-mono">
                {serviceM8Data.serviceM8_id}
              </dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">
                Original Booking ID
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                #{serviceM8Data.original_booking_id}
              </dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">
                Status
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                  {serviceM8Data.status}
                </span>
              </dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">
                Technician
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                {serviceM8Data.technician}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-gray-500">
                Notes
              </dt>
              <dd className="mt-1 text-sm text-gray-900 border border-gray-200 rounded-md p-3 bg-gray-50">
                {serviceM8Data.notes}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Layout>
  );
};

export default BookingSync;
