"use client"; //  Ensures it's a Client Component in Next.js

import Link from "next/link"; // Importing Next.js Link for internal navigation
import { useState, useEffect } from "react"; // Importing React Hooks for state management
import { useRouter } from "next/navigation";

// Navbar Component that accepts props for setting and tracking active section
const Navbar = ({ setActiveSection, activeSection }) => {
  const [scrolled, setScrolled] = useState(false); // State to track if the navbar is scrolled

  const router = useRouter();

  // Effect to check scroll position and update navbar background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true); // If user scrolls down past 50px, set scrolled to true
      } else {
        setScrolled(false); // If user scrolls back up, set scrolled to false
      }
    };

    window.addEventListener("scroll", handleScroll); // Adding event listener to track scroll
    return () => window.removeEventListener("scroll", handleScroll); // Cleanup: Remove event listener on unmount
  }, []);

  // Handles navigation + smooth scroll
  const handleNavigation = (item) => {
    const sectionId = item.replace(/\s+/g, "").toLowerCase(); // Convert menu item to lowercase
    
    // Update active section
    setActiveSection(item);
    if (item === "Home") {
      router.push("/");
      return
    }
    // Navigate to the new page
    router.push(`/${sectionId}`);

    // Wait for page load, then scroll
    setTimeout(() => {
      const targetSection = document.getElementById(sectionId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 1000); // Small delay to ensure the new page loads before scrolling

  };

  return (
    <div className="w-full px-0 mt-0 pos_zindex">
      {/* Full-width navbar with dark background and shadow */}
      <div
        className={`w-full bg-gray-800 shadow-lg p-4 transition-all duration-300 z-50 ${
          scrolled ? "fixed top-0 left-0 right-0" : ""
        }`}
      >
        {/* Navbar container - Centers the navigation items */}
        <nav className="container mx-auto flex justify-center">
          {/* Navigation List - Wraps the menu items */}
          <ul className="flex flex-wrap justify-center space-x-4 md:space-x-8 text-white font-medium text-base md:text-lg">
            {/* Mapping through an array to generate navigation links dynamically */}
            {[
              "Home",
              "About",
              "Services",
              "Packages",
              "Gallery",
              "Contact Us",
            ].map((item) => (
              <li key={item} className="relative group">
                <Link
                  href={`/${item.replace(/\s+/g, "").toLowerCase()}`} // Converts menu item to lowercase for URL-friendly linking
                  className={`relative px-2 transition ${
                    activeSection === item ? "text-green-500" : "text-white"
                  }`}
                  onClick={(e) => {
                    // e.preventDefault();
                    handleNavigation(item);
                  }}
                >
                  {item} {/* Display menu item text */}
                  {/* Underline for Active Link - Shows when the section is active */}
                  {activeSection === item && (
                    <span className="absolute left-0 bottom-[-4px] w-full h-[2px] bg-green-500"></span>
                  )}
                  {/* Underline Hover Effect - Expands when hovered */}
                  <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-green-500 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>
          {/* Right: Login Button */}
          <div>
            <Link
              href="/login"
              className="text-white px-4 py-2 rounded font-semibold transition right-0 fixed align-middle hover:text-green-500"
            >
              Login
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
};
export default Navbar; // Exports the Navbar component as the default export
