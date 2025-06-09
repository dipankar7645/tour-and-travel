"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/CommonComponents/AdminSidebar";
import { Toaster, toast } from "react-hot-toast";

export default function ViewBookingPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
        toast.error("No token found. Please log in.");
      router.push("/login");
      return;
    }

    const verifyAndFetchBookings = async () => {
      try {
        const res = await fetch("/api/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token }),
        });

        if (!res.ok) {
            toast.error("Session expired or unauthorized. Please log in again.");
          localStorage.removeItem("token");
          localStorage.removeItem("email");
          router.push("/login");
        }

        const bookingsRes = await fetch("/api/booking", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!bookingsRes.ok) {
          throw new Error("Fetching bookings failed");
        }

        const data = await bookingsRes.json();
        setBookings(data);
      } catch (err) {
        console.error("Auth/Booking Error:", err);
        toast.error("Unauthorized. Please log in again.");
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    verifyAndFetchBookings();
  }, [router]);


  return (
    <div className="flex bg-[#0e1424] text-white min-h-screen">
      <AdminSidebar />
      {loading ? (
          <div>Loading...</div>
        ) : (
      <main className="flex-1 p-6">
        <div className="min-h-screen bg-[#0e1424] text-white p-6">
          <h2 className="text-2xl font-bold mb-4">View Bookings</h2>
          <div className="grid gap-4">
            {bookings.map((booking, index) => (
              <div key={index} className="bg-[#1c2331] p-4 rounded shadow">
                <p>
                  <strong>Name:</strong> {booking.name}
                </p>
                <p>
                  <strong>Email:</strong> {booking.email}
                </p>
                <p>
                  <strong>Phone:</strong> {booking.phone}
                </p>
                <p>
                  <strong>Package:</strong> {booking.packageName}
                </p>
                <p>
                  <strong>Date:</strong> {booking.travelDate}
                </p>
                <p className="text-xs text-gray-400">
                  <strong>Booked at:</strong>{" "}
                  {new Date(
                    booking.createdAt || booking._id?.timestamp || Date.now()
                  ).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
        )}
    </div>
  );
}
