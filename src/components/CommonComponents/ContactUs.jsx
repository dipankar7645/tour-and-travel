"use client"; // Ensures this is a client-side component

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa"; // Importing social and contact icons from react-icons

import SectionHeader from "./SectionHeader";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

// ContactUs Component - Displays contact information and a contact form
export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "",
    message: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    const { name, mobile, email, subject, message } = formData;

    if (!name || !mobile || !email || !subject || !message) {
      toast.error("All fields are required.");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Message sent successfully!");
        setFormData({
          name: "",
          mobile: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        toast.error(`❌ Failed: ${data.error}`);
      }
    } catch (error) {
      console.error(error);
      toast.error("❌ Something went wrong.");
    }
  };

  return (
    <section id="contactus" className="container mx-auto p-4 scroll-mt-14">
      {/* Section Heading */}
      <SectionHeader title="Contact Us" />

      {/* Main Grid - Splits into 2 columns on medium screens and above */}
      <div className="w-full mx-auto px-4 py-12">
        {/* Get in Touch & Google Map */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Section - Get in Touch */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Get In Touch</h3>
            <p className="text-gray-600 mt-2">
              Reach out to us for any inquiries or assistance.
            </p>

            {/* Contact Details */}
            <div className="mt-6 space-y-6">
              {/* Office Address */}
              <div className="flex items-start space-x-4">
                <div className="bg-green-600 p-3 rounded-lg text-white">
                  <FaMapMarkerAlt size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-green-700">
                    Office
                  </h4>
                  <p className="text-gray-700">
                    Shop No:- 62, Opposite Rana Hospital, Rail Vihar, Medical
                    Road,
                    <br />
                    New Delhi, India - 110092
                  </p>
                </div>
              </div>

              {/* Mobile Contact */}
              <div className="flex items-start space-x-4">
                <div className="bg-green-600 p-3 rounded-lg text-white">
                  <FaPhoneAlt size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-green-700">
                    Mobile
                  </h4>
                  <p className="text-gray-700">
                    +91 9955141652, +91 8863068169
                  </p>
                </div>
              </div>

              {/* Email Address */}
              <div className="flex items-start space-x-4">
                <div className="bg-green-600 p-3 rounded-lg text-white">
                  <FaEnvelope size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-green-700">
                    Email
                  </h4>
                  <p className="text-gray-700">royaltravels2008@gmail.com</p>
                </div>
              </div>

              {/* Social Media Icons */}
              <div className="flex space-x-4 mt-4">
                <Link href="#" className="text-gray-500 hover:text-blue-600">
                  <FaFacebook size={35} />
                </Link>
                <Link href="#" className="text-gray-500 hover:text-pink-600">
                  <FaInstagram size={35} />
                </Link>
                <Link href="#" className="text-gray-500 hover:text-red-600">
                  <FaYoutube size={35} />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Section - Google Map */}
          <div className="w-full h-80">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.642097780111!2d83.37522131498145!3d26.75516388319673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39914cbe6aa92c1b%3A0x4b4a64d9b99e4fa2!2sTaj%20Tour%20%26%20Travels!5e0!3m2!1sen!2sin!4v1629027926273!5m2!1sen!2sin"
              width="100%"
              height="100%"
              allowFullScreen
              loading="lazy"
              className="rounded-lg border border-gray-300 shadow-lg"
            ></iframe>
          </div>
        </div>

        {/* Contact Form - Centered Below */}
        <div className="mt-8 w-full">
          <h3 className="text-2xl font-bold text-gray-900 text-center">
            Contact Us
          </h3>
          <p className="text-gray-600 text-center mt-2">
            Send us a message and we’ll get back to you as soon as possible.
          </p>

          <div className="mt-8 w-[70%] mx-auto bg-white p-8 rounded-lg shadow-lg">
            <form className="w-full" onSubmit={handleContactSubmit}>
              {/* Name & Mobile Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <input
                  type="text"
                  placeholder="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="p-3 border rounded-md w-full focus:ring-green-500 focus:border-green-500"
                />
                <input
                  type="text"
                  placeholder="Your Mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="p-3 border rounded-md w-full focus:ring-green-500 focus:border-green-500"
                />
              </div>

              {/* Email Input */}
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="mt-4 p-3 border rounded-md w-full focus:ring-green-500 focus:border-green-500"
              />

              {/* Subject Input */}
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                className="mt-4 p-3 border rounded-md w-full focus:ring-green-500 focus:border-green-500"
              />

              {/* Message Textarea */}
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message"
                rows="4"
                className="mt-4 p-3 border rounded-md w-full focus:ring-green-500 focus:border-green-500"
              ></textarea>

              {/* Submit Button */}
              <button
                type="submit"
                className="mt-4 w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <Link
        href="https://wa.me/+919955141652"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition"
      >
        {/* WhatsApp Icon SVG */}
        <svg viewBox="0 0 32 32" className="w-6 h-6 fill-current">
          <path d="M16.042 2.667c-7.327 0-13.276 5.938-13.276 13.265 0 2.268.582 4.51 1.685 6.493l-1.78 6.51 6.654-1.746c1.888 1.02 4.025 1.556 6.255 1.556 7.327 0 13.265-5.938 13.265-13.265s-5.938-13.265-13.265-13.265zm0 24.073c-1.938 0-3.85-.499-5.527-1.459l-.395-.229-3.944 1.033 1.073-3.91-.26-.406c-1.03-1.618-1.572-3.493-1.572-5.437 0-5.525 4.48-10.005 10.005-10.005s10.005 4.48 10.005 10.005-4.48 10.005-10.005 10.005zm6.653-7.422c-.365-.187-2.152-1.064-2.488-1.184-.336-.125-.583-.188-.813.187-.229.375-.938 1.184-1.15 1.428-.208.229-.417.25-.781.042-.365-.208-1.543-.571-2.938-1.818-1.087-.938-1.822-2.104-2.031-2.469-.208-.365-.021-.562.157-.75.167-.167.365-.438.542-.667.187-.229.25-.396.375-.656.125-.26.063-.479-.021-.667-.083-.187-.813-1.958-1.113-2.688-.292-.729-.583-.615-.813-.625-.208-.01-.438-.01-.667-.01-.229 0-.605.083-.917.417s-1.205 1.181-1.205 2.875 1.235 3.334 1.406 3.573c..." />
        </svg>
      </Link>
    </section>
  );
}
