"use client";
import { useState } from "react"; 
import {
  FaMapMarkerAlt,
  FaStar,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa"; 
import SectionHeader from "./SectionHeader";
import Image from "next/image"; 
import { useRouter } from "next/navigation";
import Link from "next/link";

// Tour Packages Data - Array of tour packages offered
const tourPackages = [
  {
    id: 1,
    image: "/images/Mansarovar-tour.jpg",
    title: "Mansarovar",
    route: "Mansarovar",
    description:
      "Experience the divine serenity of Mount Kailash and Lake Mansarovar, sacred to Hindus, Buddhists, Jains, and Bon followers.",
    rating: 5, 
  },
  {
    id: 2,
    image: "/images/Chardhamyatra-tour.jpg",
    title: "Chardham",
    route: "Chardham Yatra",
    description:
      "The Chardham Yatra is a journey of faith, nature, and cultural exploration. Taj Tour and Travel in Gorakhpur ensures a seamless experience.",
    rating: 5,
  },
  {
    id: 3,
    image: "/images/Pashupatinath-tour.jpg",
    title: "Pashupati Nath Darshan (Nepal)",
    route: "Gorakhpur - Lumbini - Kathmandu - Bhaktapur",
    description:
      "The Pashupatinath Temple is a famous and sacred Hindu temple complex located on the banks of the Bagmati River.",
    rating: 5,
  },
  {
    id: 4,
    image: "/images/Kathmandu-tour.jpg",
    title: "Kathmandu Tour Package",
    route: "Gorakhpur - Lumbini - Pokhara - Kathmandu - Janakpur",
    description:
      "Explore Kathmandu, the cultural and historical capital of Nepal with breathtaking views and temples.",
    rating: 5,
  },
  {
    id: 5,
    image: "/images/Muktinath-tour.jpg",
    title: "Muktinath Tour Package",
    route:
      "Gorakhpur - Lumbini - Pokhara - Jomsom - Muktinath Darshan - Manokamna Temple - Kathmandu - Chitwan",
    description:
      "Visit the sacred Muktinath temple, an important pilgrimage site in Nepal for both Hindus and Buddhists.",
    rating: 5,
  },
  {
    id: 6,
    image: "/images/Janakpur-tour.jpg",
    title: "Janakpur Tour",
    route: "Gorakhpur - Lumbini - Pokhara - Kathmandu - Janakpur",
    description:
      "Discover Janakpur, the birthplace of Goddess Sita and a vibrant cultural hub.",
    rating: 5,
  },
  {
    id: 7,
    image: "/images/Darjeeling-Packages.jpg",
    title: "Darjeeling Tour (North East India)",
    route: "Gorakhpur - Sikkim - Gangtok - Kathmandu - Pokhara",
    description:
      "Darjeeling is famous for its stunning mountain vistas, including views of Kanchenjunga, the third highest mountain in the world, and its cultural heritage sites.",
    rating: 5,
  },
  {
    id: 8,
    image: "/images/Uttarakhand-Packages.jpg",
    title: "Uttrakhand Tour",
    route:
      "Gorakhpur - Haridwar - Yamunotri - Gangotri - Kedarnath - Badrinath - Almora - Nainital",
    description:
      "Uttarakhand is known for its breathtaking mountain landscapes and sacred temples like Yamunotri, Gangotri, Kedarnath, and Badrinath. Explore these famous sites in the Garhwal and Kumaon regions.",
    rating: 5,
  },
  {
    id: 9,
    image: "/images/Pokhra-packages.jpg",
    title: "Pokhara Adventure Tour (Nepal)",
    route: "Gorakhpur - Pokhara - Peace Pagoda - Sarangkot",
    description:
      "Pokhara is a city on Phewa Lake in central Nepal. It's known as a gateway to the Annapurna Circuit, a popular trail in the Himalayas. It has museums, including the International Mountain Museum.",
    rating: 5,
  },
];

// TourPackages Component - Displays a list of available tour packages

export default function TourPackages() {
  const router = useRouter();

  return (
    <section id="packages" className="container mx-auto p-4">
      {/* Section Header */}
      <SectionHeader title="Awesome Packages" />

      {/* Tour Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {tourPackages.map((packageItem) => (
          <div
            key={packageItem.id} // Unique key for each package
            className="bg-white shadow-lg rounded-lg overflow-hidden"
          >
            {/* Tour Image with Hover Effect */}
            <div className="relative w-full h-64 overflow-hidden rounded-t-lg transition-transform duration-300 transform hover:scale-105">
              <Image
                src={packageItem.image} // Image source
                alt={packageItem.title} // Alt text for accessibility
                layout="fill" // Ensures image fills the container
                objectFit="cover" // Maintains aspect ratio and covers the container
                className="rounded-t-lg"
              />
            </div>

            {/* Contact Section - Arranged in a Compact Horizontal Line */}
            <div className="flex items-center justify-center space-x-2 mt-2">
              {/* Phone Button */}
              <Link
                href="tel:+919955141652"
                className="flex items-center px-2 py-1 bg-gray-900 text-white rounded-md text-xs hover:bg-gray-700 transition"
              >
                <FaPhoneAlt className="mr-1 text-sm" /> 
              </Link>

              {/* WhatsApp Button */}
              <Link
                href="https://wa.me/9955141652"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-3 py-1 bg-green-600 text-white rounded-md text-xs hover:bg-green-700 transition border-2 border-white focus:ring-2 focus:ring-green-400"
                aria-label="Chat on WhatsApp"
              >
                <FaWhatsapp className="text-lg" />
              </Link>

              {/* Enquiry Button */}
              <Link
                href="/enquiry"
                className="flex items-center px-3 py-1 bg-gray-800 text-white rounded-md text-xs hover:bg-gray-700 transition"
              >
                <FaEnvelope className="mr-1 text-sm" /> Enquiry
              </Link>

              {/* Read More Button */}
              <button
                className="px-3 py-1 bg-blue-600 text-white rounded-md text-xs hover:bg-blue-700 transition"
                onClick={() => router.push("/packages")}
              >
                Read More
              </button>
            </div>

            {/* Tour Content */}
            <div className="p-4 text-center">
              {/* Location Route */}
              <div className="flex items-center justify-center text-green-600 text-sm">
                <FaMapMarkerAlt className="mr-1" /> {packageItem.route}
              </div>

              {/* Tour Package Title */}
              <h3 className="text-xl font-semibold text-gray-900 mt-3">
                {packageItem.title}
              </h3>

              {/* Ratings Section */}
              <div className="flex justify-center mt-2 text-yellow-500">
                {Array(packageItem.rating)
                  .fill()
                  .map((_, index) => (
                    <FaStar key={index} />
                  ))}
              </div>

              {/* Package Description */}
              <p className="text-gray-600 mt-2">{packageItem.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
