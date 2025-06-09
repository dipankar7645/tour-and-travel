"use client"; 

import { useState, useEffect, useRef } from "react"; // Importing React hooks for state management, lifecycle handling, and DOM manipulation
import SectionHeader from "./SectionHeader"; // Importing the SectionHeader component for displaying the form heading


// Sample testimonials data
const testimonials = [
  {
    id: 1,
    name: "Anjali Sharma",
    location: "Greater Noida",
    text: "The Muktinath tour was an unforgettable experience. The service was impeccable, and I felt well taken care of throughout the entire journey. Highly recommend this tour for anyone seeking adventure and spirituality!",
  },
  {
    id: 2,
    name: "Ravi Kumar",
    location: "Noida",
    text: "The Pokhara Adventure Tour was amazing. The stunning views and peaceful environment helped me reconnect with nature. I can’t wait to book another tour with this team!",
  },
  {
    id: 3,
    name: "Suresh Pandey",
    location: "kanpur",
    text: "The Pashupati Nath Darshan was a spiritual journey of a lifetime. I felt blessed to visit such a sacred site, and everything was perfectly organized by the team. Truly a memorable experience!",
  },
  {
    id: 4,
    name: "Priya Verma",
    location: "Delhi",
    text: "The trip to Nepal was one of the best travel experiences I've ever had. Great team coordination and exceptional service!",
  },
  {
    id: 5,
    name: "Vikram Singh",
    location: "Mumbai",
    text: "I had an amazing experience with Royal Taj Travels. The tour guide was knowledgeable, and the entire trip was very well managed.",
  },
];

const TestimonialSection = () => {
  // State to track the currently active testimonial index
  const [activeIndex, setActiveIndex] = useState(1);

  // State to track which testimonial is clicked (selected manually)
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Reference to the testimonial container for smooth scrolling
  const carouselRef = useRef(null);

  // Auto-slide effect: changes active testimonial every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
      setSelectedIndex(null); // Reset selection after slide change
      scrollToActiveTestimonial();
    }, 2000);

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);

  // Function to scroll to the currently active testimonial smoothly
  const scrollToActiveTestimonial = () => {
    if (carouselRef.current) {
      const scrollAmount = activeIndex * carouselRef.current.offsetWidth;
      carouselRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section
      id="testimonials"
      className="container mx-auto px-6 py-10 overflow-hidden"
    >
      {/* Section Header */}
      <SectionHeader title="Testimonial" />

      {/* Testimonial Scrolling Container */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={carouselRef}
          className="flex space-x-6 transition-transform duration-500 ease-in-out"
          style={{
            scrollBehavior: "smooth", // Enables smooth scrolling
            overflowX: "scroll", // Allows horizontal scrolling
            scrollbarWidth: "none", // Hides scrollbar in Firefox
            msOverflowStyle: "none", // Hides scrollbar in Internet Explorer
          }}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`flex-none w-full md:w-1/3 p-6 rounded-lg shadow-lg transition cursor-pointer duration-500 text-center ${
                selectedIndex === index || activeIndex === index
                  ? "bg-green-500 text-white scale-105" // Highlight the selected/active testimonial
                  : "bg-white text-gray-900 opacity-50 hover:opacity-100 transition-opacity duration-300" // Default styling for inactive testimonials
              }`}
              onClick={() => setSelectedIndex(index)} // Handles manual selection
            >
              {/* Person's Name - Always Black & No Duplicates */}
              <h3 className="text-xl font-bold text-black">
                {testimonial.name}
              </h3>

              {/* Location - Changes color based on selection */}
              <p
                className={`text-sm ${
                  selectedIndex === index || activeIndex === index
                    ? "text-white"
                    : "text-gray-600"
                }`}
              >
                {testimonial.location}
              </p>

              {/* Testimonial Text */}
              <p className="mt-3 text-base">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
