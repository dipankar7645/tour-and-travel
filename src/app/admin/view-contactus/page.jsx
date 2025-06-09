"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/CommonComponents/AdminSidebar";
import { Toaster, toast } from "react-hot-toast";

export default function ViewContactUs() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
        toast.error("Unauthorized. Please log in.");
      router.push("/login");
      return;
    }

    const verifyAndFetch = async () => {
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

        const contactsRes = await fetch("/api/contact", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!contactsRes.ok) throw new Error("Failed to fetch contacts");

        const data = await contactsRes.json();
        setContacts(data);
      } catch (err) {
        console.error("Auth or Data Fetch Error:", err);
        toast.error("Unauthorized. Please log in again.");
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    verifyAndFetch();
  }, [router]);

  return (
    <div className="flex bg-[#0e1424] text-white min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">View Contact Us Submissions</h2>
        {loading ? (
          <div>Loading...</div>
        ) : contacts.length === 0 ? (
          <div>No contact submissions found.</div>
        ) : (
          <div className="grid gap-4">
            {contacts.map((contact, index) => (
              <div key={index} className="bg-[#1c2331] p-4 rounded shadow">
                <p><strong>Name:</strong> {contact.name}</p>
                <p><strong>Email:</strong> {contact.email}</p>
                <p><strong>Mobile:</strong> {contact.mobile}</p>
                <p><strong>Subject:</strong> {contact.subject}</p>
                <p><strong>Message:</strong> {contact.message}</p>
                <p className="text-xs text-gray-400">
                  <strong>Submitted at:</strong>{" "}
                  {new Date(contact.createdAt || contact._id?.timestamp || Date.now()).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
