'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminSidebar() {
  const pathname = usePathname();

  const linkClass = (path) =>
    `p-2 rounded hover:bg-blue-600 ${pathname === path ? 'bg-blue-700 font-semibold' : ''}`;
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    localStorage.removeItem('name');
    // Redirect to login page
    window.location.href = '/';
  };

  return (
    <aside className="w-64 bg-[#1c2331] text-white p-6 space-y-4 shadow-lg min-h-screen">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
      <nav className="flex flex-col space-y-2">
      <Link href="/admin/dashboard" className={linkClass('/admin/dashboard')}>
          Dashboard
        </Link>
        <Link href="/admin/add-admin" className={linkClass('/admin/add-admin')}>
          Add Admin
        </Link>
        <Link href="/admin/view-bookings" className={linkClass('/admin/view-bookings')}>
          View Bookings
        </Link>
        <Link href="/admin/view-contactus" className={linkClass('/admin/view-contactus')}>
          View Contact Us
        </Link>
        <Link href="/admin/view-tour" className={linkClass('/admin/view-tour')}>
          View Tours
        </Link>
        <button
          onClick={logout}
          className="mt-6 w-full bg-red-600 hover:bg-red-700 py-2 rounded font-semibold"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
}
