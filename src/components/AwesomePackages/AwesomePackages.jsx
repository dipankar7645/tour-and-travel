"use client"; // Enables client-side rendering in Next.js

import { useState } from "react";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa"; 
import { FaStar } from "react-icons/fa";
import SectionHeader from "../CommonComponents/SectionHeader"; // Importing a reusable component for section header
import Image from "next/image"; 
import Link from "next/link"; 

// Functional Component to display a list of Tour Packages
export default function EnhancedTourPackages({ tourPackages }) {
  return (
    <section id="packages" className="container mx-auto px-6 py-12 bg-gray-100 scroll-mt-5">
      {/* Section Header */}
      <SectionHeader title="Our Exclusive Royal Tour Packages" />

      <div className="space-y-10 mt-8">
        {/* Mapping through tourPackages array and rendering each package */}
        {tourPackages.map((packageItem) => (
          <div
            key={packageItem.id} // Assigning unique key for each package
            className="bg-white shadow-lg rounded-lg overflow-hidden flex flex-col md:flex-row items-center px-8"
          >
            {/* Image Section */}
            <div className="md:w-1/3 w-full">
              <Image
                src={packageItem.image} 
                alt={packageItem.title} 
                width={400}
                height={300}
                className="rounded-lg object-cover w-full h-auto transition-transform transform hover:scale-110 hover:shadow-lg"
              />

              {/* Contact Information Section (Arranged Horizontally and Compressed) */}
              <div className="flex justify-center mt-6 space-x-2">
                {/* Phone Call Button */}
                <Link
                  href="tel:9955141652"
                  className="flex items-center px-3 py-2 bg-gray-900 text-white rounded-md text-xs hover:bg-gray-700 transition"
                >
                  <FaPhoneAlt className="mr-1" /> Call
                </Link>

                {/* WhatsApp Contact Button */}
                <Link
                  href="https://wa.me/9955141652"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-3 py-2 bg-green-500 text-white rounded-md text-xs hover:bg-green-600 transition"
                >
                  <FaWhatsapp className="mr-1" /> WhatsApp
                </Link>

                {/* Enquiry Button */}
                <Link
                  href="/enquiry"
                  className="flex items-center px-3 py-2 bg-gray-800 text-white rounded-md text-xs hover:bg-gray-700 transition"
                >
                  <FaEnvelope className="mr-1" /> Enquiry
                </Link>
              </div>
            </div>

            {/* Package Details Section */}
            <div className="md:w-2/3 w-full p-6">
              {/* Route Information */}
              <div className="flex items-center text-green-600 text-sm mb-2">
                <FaMapMarkerAlt className="mr-2" /> {packageItem.route}
              </div>

              {/* Package Title */}
              <h3 className="text-2xl font-bold text-gray-900">
                {packageItem.title}
              </h3>

              {/* Display Star Ratings */}
              <div className="flex mt-2 text-yellow-500">
                {Array(packageItem.rating)
                  .fill()
                  .map((_, index) => (
                    <FaStar key={index} />
                  ))}
              </div>

              {/* Package Description */}
              <p className="text-gray-700 mt-4">{packageItem.description}</p>

              {/* Best Time to Visit Section (if available) */}
              {packageItem.details?.bestTimeToVisit && (
                <div className="mt-4">
                  <h3 className="text-lg font-bold text-gray-900">
                    Best Time to Visit
                  </h3>
                  <ul className="list-disc pl-6 mt-2 text-gray-700">
                    {packageItem.details.bestTimeToVisit.map(
                      (season, index) => (
                        <li key={index}>
                          <strong className="text-black">
                            {season.season}:
                          </strong>{" "}
                          {season.description}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
