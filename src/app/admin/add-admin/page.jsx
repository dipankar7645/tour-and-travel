"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/CommonComponents/AdminSidebar";
import { Toaster, toast } from "react-hot-toast";

export default function AddAdminUsers() {
  const [form, setForm] = useState({ email: "", name: "", password: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // 🔐 Token verification on page load
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Unauthorized. Please log in.");
      router.push("/login");
      return;
    }

    const verifyToken = async () => {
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
    };

    verifyToken();
  }, [router]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    setLoading(true);

    const res = await fetch("/api/add-admin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      toast.success("Admin user added successfully!");
      setForm({ email: "", name: "", password: "" });
    } else {
      toast.error(data.error || "Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <div className="flex bg-[#0e1424] text-white min-h-screen">
      <Toaster position="top-right" />
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="min-h-screen bg-[#0e1424] text-white flex items-center justify-center p-6">
          <form
            onSubmit={handleSubmit}
            className="bg-[#1c2331] p-8 rounded-lg w-full max-w-md space-y-4 shadow"
          >
            <h2 className="text-2xl font-bold mb-4 text-center">
              Add Admin User
            </h2>

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full p-2 rounded bg-[#0e1424] border border-gray-600"
            />

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full p-2 rounded bg-[#0e1424] border border-gray-600"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full p-2 rounded bg-[#0e1424] border border-gray-600"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded font-semibold"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Admin"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
