"use client"; // ✅ Ensures this is a Client Component in Next.js

// Import React hooks for state management and side effects
import { useState, useEffect } from "react";

// Import Next.js Image component for optimized image rendering
import Image from "next/image";

// Import left and right arrow icons from react-icons for navigation
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Import Next.js Link component for client-side navigation
import Link from "next/link";
// ✅ Slide data
const slides = [
  {
    id: 1,
    image: "/images/bg-hero.jpg",
    title: "Sacred Beauty of Nepal: Pashupatinath & The Majestic Himalayas",
    text: "A breathtaking blend of Nepal’s sacred Pashupatinath Temple and the majestic Himalayas in one iconic image.",
  },
  {
    id: 2,
    image: "/images/bg-hero2.jpg",
    title: "Chardham: The Spiritual Gateway to Divinity",
    text: "Hindu temples—Badrinath, Kedarnath, Gangotri, and Yamunotri—nestled in the lap of the majestic Himalayas.",
  },
  {
    id: 3,
    image: "/images/bg-hero3.jpg",
    title: "Exploring the Beauty of Nepal",
    text: "A Journey Through Culture, Nature, and Adventure. Nepal offers an unforgettable experience for every traveler.",
  },
];

// ✅ Hero Component
export default function Hero() {
  const [current, setCurrent] = useState(0);

  // ✅ Auto-slide effect every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[720px] overflow-hidden">
      {/* ✅ Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* ✅ Background Image */}
          <Image
            src={slide.image}
            alt={slide.title}
            layout="fill"
            objectFit="cover"
            priority={index === 0} // Load first slide faster
            className="brightness-75"
          />

          {/* ✅ Text Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold">
              {slide.title}
            </h1>
            <p className="mt-3 text-lg md:text-2xl">{slide.text}</p>
          </div>
        </div>
      ))}

      {/* ✅ Always Visible Contact Us Button */}
      <Link href="/contactus" passHref>
        <button className="absolute bottom-10 left-10 px-4 py-2 bg-green-500 text-white text-sm font-semibold rounded-md hover:bg-green-600 transition shadow-md">
          Contact Us
        </button>
      </Link>

      {/* ✅ Left Navigation Button (Improved Accessibility & Visibility) */}
      <button
        onClick={() =>
          setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
        }
        aria-label="Previous Slide"
        className="absolute top-1/2 left-5 transform -translate-y-1/2 bg-black/70 hover:bg-black/90 p-4 rounded-full text-white shadow-lg transition-all focus:ring focus:ring-white w-12 h-12 flex items-center justify-center"
      >
        <FaChevronLeft size={24} />
      </button>

      {/* ✅ Right Navigation Button (Improved Accessibility & Visibility) */}
      <button
        onClick={() =>
          setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
        }
        aria-label="Next Slide"
        className="absolute top-1/2 right-5 transform -translate-y-1/2 bg-black/70 hover:bg-black/90 p-4 rounded-full text-white shadow-lg transition-all focus:ring focus:ring-white w-12 h-12 flex items-center justify-center"
      >
        <FaChevronRight size={24} />
      </button>

      {/* ✅ Dots Indicator */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition ${
              index === current ? "bg-white scale-125" : "bg-gray-500"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
}
