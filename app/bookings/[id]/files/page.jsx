'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Layout from '../../../../components/Layout';

const BookingFiles = () => {
  const { id } = useParams();
  const [files, setFiles] = useState([]);

  useEffect(() => {
    if (!id) return;
    const fetchFiles = async () => {
      try {
        const response = await axios.get(`/api/bookings/${id}/files`);
        setFiles(response.data);
      } catch (error) {
        console.error('Error fetching files', error);
      }
    };
    fetchFiles();
  }, [id]);

  return (
    <Layout>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Files for Booking #{id}</h2>
        <Link href={`/bookings/${id}`} className="text-indigo-600 hover:text-indigo-500 font-medium">
          &larr; Back to Booking
        </Link>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul role="list" className="divide-y divide-gray-200">
          {files.map((file) => (
            <li key={file.id}>
              <a href={file.url} target="_blank" rel="noopener noreferrer" className="block hover:bg-gray-50">
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-indigo-600 truncate">{file.name}</p>
                    <div className="ml-2 flex-shrink-0 flex">
                      <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        Available
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        Click to download or view
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            </li>
          ))}
          {files.length === 0 && (
            <li className="px-4 py-4 sm:px-6 text-gray-500 text-sm">
              No files found for this booking.
            </li>
          )}
        </ul>
      </div>
    </Layout>
  );
};

export default BookingFiles;
