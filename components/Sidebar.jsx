'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Sidebar = () => {
  const pathname = usePathname();

  const isActive = (path) => {
    return pathname.startsWith(path) 
      ? "bg-indigo-50 text-indigo-700 border-r-4 border-indigo-600" 
      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900";
  };

  const linkClasses = "block px-6 py-3 text-sm font-medium transition-colors duration-150";

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen hidden md:block">
      <div className="py-4">
        <ul className="space-y-1">
          <li>
            <Link href="/auth/me" className={`${linkClasses} ${isActive('/auth/me')}`}>
              Dashboard
            </Link>
          </li>
          <li>
            <Link href="/bookings" className={`${linkClasses} ${isActive('/bookings')}`}>
              My Bookings
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
