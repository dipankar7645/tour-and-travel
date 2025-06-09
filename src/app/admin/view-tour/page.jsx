"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/CommonComponents/AdminSidebar";
import { Toaster, toast } from "react-hot-toast";

export default function ViewToursPage() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("No token found. Please log in.");
      router.push("/login");
      return;
    }

    const verifyAndFetchTours = async () => {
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
          router.push("/login");
          return;
        }

        const toursRes = await fetch("/api/tour", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!toursRes.ok) {
          throw new Error("Fetching tours failed");
        }

        const data = await toursRes.json();
        setTours(data);
      } catch (error) {
        console.error("Tour Auth Error:", error);
        toast.error("Unauthorized or network issue.");
        localStorage.removeItem("token");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    verifyAndFetchTours();
  }, [router]);

  return (
    <div className="flex bg-[#0e1424] text-white min-h-screen">
      <AdminSidebar />
      {loading ? (
        <div className="p-6">Loading tours...</div>
      ) : (
        <main className="flex-1 p-6">
          <div className="min-h-screen bg-[#0e1424] text-white p-6">
            <h2 className="text-2xl font-bold mb-4">View Tour Enquiries</h2>
            <div className="grid gap-4">
              {tours.map((tour, index) => (
                <div key={index} className="bg-[#1c2331] p-4 rounded shadow">
                  <p><strong>Name:</strong> {tour.name}</p>
                  <p><strong>Email:</strong> {tour.email}</p>
                  <p><strong>Phone:</strong> {tour.phone}</p>
                  <p><strong>Subject:</strong> {tour.subject}</p>
                  <p><strong>Message:</strong> {tour.message}</p>
                  <p className="text-xs text-gray-400">
                    <strong>Submitted at:</strong>{" "}
                    {new Date(
                      tour.createdAt || tour._id?.timestamp || Date.now()
                    ).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}
      <Toaster position="top-right" />
    </div>
  );
}
