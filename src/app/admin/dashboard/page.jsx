"use client";

import Link from "next/link";
import { useEffect,useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/CommonComponents/AdminSidebar";
import { Toaster, toast } from "react-hot-toast";

export default function AdminDashboard() {
  const router = useRouter();
  const [name, setName] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedName = localStorage.getItem("name");
    
    if (!token) {
        toast.error("Unauthorized. Please log in.");
      router.push("/login");
    }

    if (storedName) {
      setName(storedName);
    }
  }, []);

  return (
    <div className="flex bg-[#0e1424] text-white min-h-screen">
      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 bg-[#0e1424] text-white p-10">
      <h1 className="text-3xl font-bold mb-6">Welcome, {name}</h1>
        <p className="text-gray-300">
          Use the sidebar to manage bookings and users.
        </p>
      </main>
    </div>
  );
}
