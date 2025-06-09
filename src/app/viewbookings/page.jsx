'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ViewBookingPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      router.push('/login');
      return;
    }

    // First: verify token before fetching bookings
    const verifyToken = async () => {
      const verifyRes = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      if (!verifyRes.ok) {
        alert("Session expired. Please log in again.");
        localStorage.removeItem('token');
        localStorage.removeItem('email');
        router.push('/login');
        return;
      }

      // Token verified → now fetch bookings
      const bookingsRes = await fetch('/api/booking', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!bookingsRes.ok) {
        alert("Unauthorized access to bookings.");
        router.push('/login');
        return;
      }

      const bookingsData = await bookingsRes.json();
      setBookings(bookingsData);
      setLoading(false);
    };

    verifyToken();
  }, []);

  if (loading) return <div className="text-white text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#0e1424] text-white p-6">
      <h2 className="text-2xl font-bold mb-4">View Bookings</h2>
      <div className="grid gap-4">
        {bookings.map((booking, index) => (
          <div key={index} className="bg-[#1c2331] p-4 rounded shadow">
            <p><strong>Name:</strong> {booking.name}</p>
            <p><strong>Email:</strong> {booking.email}</p>
            <p><strong>Phone:</strong> {booking.phone}</p>
            <p><strong>Package:</strong> {booking.packageName}</p>
            <p><strong>Date:</strong> {booking.travelDate}</p>
            <p className="text-xs text-gray-400">
              <strong>Booked at:</strong> {new Date(booking.createdAt || booking._id?.getTimestamp()).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
