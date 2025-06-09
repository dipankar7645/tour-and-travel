"use client"; // Ensures this is a client-side component

import { useState } from "react"; // React hook for managing state
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaPhone } from "react-icons/fa"; // Importing icons for contact buttons
import SectionHeader from "./SectionHeader"; // Importing section header component for section title
import Image from "next/image"; // Importing Next.js Image component for optimized image rendering
import { useRouter } from "next/navigation"; // Importing Next.js router for navigation
import Link from "next/link"; // Importing Link for navigation without page reload

// Service Data - An array of services offered by the company
const services = [
  {
    id: 1,
    image: "/images/nepal-bhutan.jpg",
    title: "Nepal and Bhutan Tour",
    description:
      "Explore the enchanting beauty of Nepal and Bhutan, offering breathtaking landscapes, rich culture, ancient temples, and serene Himalayan experiences.",
  },
  {
    id: 2,
    image: "/images/india-tour.jpg",
    title: "India Tour Packages",
    description:
      "Discover India with diverse tour packages featuring iconic landmarks, cultural heritage, vibrant festivals, pristine beaches, and majestic hill stations.",
  },
  {
    id: 3,
    image: "/images/hotel-booking.jpg",
    title: "Hotel Booking",
    description:
      "Easily book hotels worldwide with great deals, luxurious amenities, flexible options, and personalized services for a seamless travel experience.",
  },
  {
    id: 4,
    image: "/images/air-ticket.jpg",
    title: "Air Ticket Booking",
    description:
      "Book air tickets effortlessly with competitive prices, flexible options, and seamless service for domestic and international flights worldwide.",
  },
  {
    id: 5,
    image: "/images/taxi.jpg",
    title: "Pre-Paid Cab Arrangement",
    description:
      "Pre-paid cab arrangements ensure reliable transportation with upfront fares, professional drivers, and convenient bookings for stress-free travel experiences.",
  },
  {
    id: 6,
    image: "/images/bus.jpg",
    title: "Bus Booking",
    description:
      "Book bus tickets easily with multiple operators, affordable fares, comfortable seating options, and seamless service for hassle-free journeys.",
  },
  {
    id: 7,
    image: "/images/immi.jpg",
    title: "Immigration Services",
    description:
      "Assisting individuals in navigating visa processes, residency applications, and legal formalities for seamless international relocation and settlement.",
  },
];

// Services Section Component - Displays a list of available services
export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState(null); // State to track selected service for hover effect
  const [showMail, setShowMail] = useState(false); // State to show mail when WhatsApp is clicked
  const [expanded, setExpanded] = useState({}); // State to track "Read More" button status
  const router = useRouter(); // Router for handling navigation

  // Function to handle smooth scrolling to Enquiry Section
  const handleEnquiryClick = () => {
    const enquirySection = document.getElementById("enquiry");
    if (enquirySection) {
      enquirySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Function to handle WhatsApp click and show mailto option
  const handleWhatsAppClick = () => {
    setShowMail(true); // Show mail temporarily
    setTimeout(() => {
      setShowMail(false); // Hide mail after 4 seconds
    }, 4000);
    window.location.href = "https://wa.me/7618836789"; // Open WhatsApp chat
  };

  // Function to toggle "Read More" state for each service
  const toggleReadMore = (id) => {
    setExpanded((prevState) => ({ ...prevState, [id]: !prevState[id] }));
  };

  return (
    <section id="services" className="container mx-auto p-4">
      {/* Section Header */}
      <SectionHeader title="Our Services" />

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        {services.map((service) => (
          <div
            key={service.id} // Unique key for each service
            className={`p-6 shadow-lg rounded-lg text-center transition-all duration-300 cursor-pointer ${
              selectedService === service.id
                ? "bg-green-400 text-white scale-105"
                : "bg-white hover:shadow-2xl hover:scale-105"
            }`}
            onClick={() => setSelectedService(service.id)} // Updates selected service on click
          >
            {/* Service Image */}
            <div className="relative w-full h-48 overflow-hidden rounded-lg transition-transform duration-300 transform">
              <Image
                src={service.image}
                alt={service.title}
                layout="fill"
                objectFit="cover"
                className="rounded-lg"
              />
            </div>

            {/* Service Title and Description */}
            <h5
              className={`text-lg font-semibold mt-3 ${
                selectedService === service.id ? "text-white" : "text-gray-900"
              }`}
            >
              {service.title}
            </h5>
            <p
              className={`text-gray-500 text-sm mt-2 ${
                selectedService === service.id ? "text-white" : ""
              }`}
            >
              {service.description}
            </p>

            {/* Contact Buttons */}
            <div className="flex justify-center space-x-2 mt-3">
              {/* Phone Button */}
              <button
                className={`flex items-center px-3 py-1 rounded-md text-xs transition ${
                  selectedService === service.id
                    ? "bg-gray-800 text-white"
                    : "bg-gray-900 text-white hover:bg-gray-700"
                }`}
              >
                <FaPhone className="mr-2" /> 9955141652
              </button>

              {/* WhatsApp Button */}
              <button
                onClick={handleWhatsAppClick}
                aria-label="chat on whatsapp" // For screen readers
                className={`flex items-center px-3 py-1 rounded-md text-xs transition ${
                  selectedService === service.id
                    ? "bg-green-700 text-white"
                    : "bg-green-500 text-white hover:bg-green-600"
                }`}
              >
                <FaWhatsapp className="mr-1 text-sm" />
                <span>9955141652</span> 
              </button>
            </div>

            {/* Enquiry & Read More Buttons */}
            <div className="flex items-center justify-center space-x-2 mt-2">
              {/* Enquiry Button */}
              <Link
                href="/enquiry"
                className="flex items-center px-3 py-1 bg-gray-800 text-white rounded-md text-xs hover:bg-gray-700 transition w-auto"
              >
                <FaEnvelope className="mr-1 text-sm" /> Enquiry
              </Link>

              {/* Read More Button */}
              <button
                className="px-3 py-1 bg-blue-600 text-white rounded-md text-xs hover:bg-blue-700 transition w-auto"
                onClick={() => router.push("/services")}
              >
                {expanded[service.id] ? "Read Less" : "Read More"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Mailto Option */}
      {showMail && (
        <div className="fixed bottom-5 left-5 bg-blue-600 text-white px-4 py-2 rounded-md shadow-lg transition-opacity duration-300">
          <Link href="mailto:royaltravels2008@gmail.com">
            royaltravels2008@gmail.com
          </Link>
        </div>
      )}
    </section>
  );
}
