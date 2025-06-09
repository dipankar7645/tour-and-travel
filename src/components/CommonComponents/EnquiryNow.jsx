"use client";

import React, { useEffect, useState } from "react";
import SectionHeader from "./SectionHeader";
import toast from "react-hot-toast";

const EnquiryNow = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  // Background lazy-load effect
  useEffect(() => {
    const section = document.querySelector("#enquiry-bg");

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsLoaded(true);
            observer.unobserve(entry.target);
          }
        });
      });

      if (section) observer.observe(section);
    } else {
      setIsLoaded(true);
    }
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("/api/tour", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        createdAt: new Date().toISOString(),
      }),
    });

    const result = await response.json();
    if (result.status === 200) {
      toast.success("Tour booked successfully!");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } else {
      toast.error("Booking failed. Please try again.");
    }
  };

  return (
    <section id="enquiry" className="container mx-auto p-4">
      <SectionHeader title="Enquiry Now" />

      <div
        id="enquiry-bg"
        className="relative w-full bg-cover bg-center transition-opacity duration-700 ease-in-out"
        style={{
          backgroundImage: isLoaded
            ? "url('/images/Enquiry.jpg')"
            : "url('/images/placeholder.jpg')",
          opacity: isLoaded ? 1 : 0.5,
        }}
      >
        <div className="container mx-auto py-16 px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center">
          {/* Left Side Content */}
          <div className="md:w-1/2 text-white">
            <h2 className="text-4xl font-bold mt-2">Online Booking</h2>
            <p className="mt-4 text-lg">
              Experience hassle-free booking with our user-friendly online platform. Whether you're planning your next trip or scheduling a service, our seamless process ensures quick and efficient results.
            </p>
            <p className="mt-4 text-lg">
              Enjoy the convenience of managing your bookings with just a few clicks. Our platform is designed to provide clarity and ease.
            </p>
          </div>

          {/* Right Side Booking Form */}
          <div className="md:w-1/2 bg-white bg-opacity-20 p-6 md:p-10 rounded-lg shadow-lg">
            <h2 className="text-white text-3xl font-bold mb-6">Book A Tour</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 bg-transparent border border-white text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 bg-transparent border border-white text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                  required
                />
                <input
                  type="text"
                  name="phone"
                  placeholder="Mobile No"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full p-3 bg-transparent border border-white text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                  required
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-3 bg-transparent border border-white text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                  required
                />
              </div>

              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3 bg-transparent border border-white text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-green-400 rounded mt-4 h-24"
                required
              ></textarea>

              <button
                type="submit"
                className="w-full bg-green-500 text-white font-semibold py-3 rounded mt-4 hover:bg-green-600 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnquiryNow;
