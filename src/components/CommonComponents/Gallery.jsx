"use client"; // Ensures this is a client-side component

import Image from "next/image"; // Next.js optimized image component for better performance
import SectionHeader from "./SectionHeader"; // Importing Section Header component for section title

// PhotoGallery Component - Displays a grid of images
export default function PhotoGallery({ images }) {
  return (
    <section id="gallery" className="container mx-auto px-10 lg:px-20 py-10 scroll-mt-8">
      {/* Section Heading */}
      <SectionHeader title="Photo Gallery" />

      {/* Image Grid - Responsive layout with different grid columns for various screen sizes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {images.map((img, index) => (
          <div
            key={index} // Unique key for each image (React requires keys in lists)
            className="rounded-lg overflow-hidden shadow-md"
            // Styling: Rounded corners, hidden overflow, shadow effect for depth
          >
            {/* Image Component for optimized loading */}
            <Image
              src={img} // Image source (URL passed as a prop)
              alt={`Gallery Image ${index + 1}`} // Alt text for accessibility
              width={350} // Fixed width to maintain aspect ratio
              height={350} // Fixed height to ensure uniform image display
              className="w-full h-[250px] object-cover transition duration-300 ease-in-out transform hover:scale-105"
              // Styling:
              // - `w-full` ensures the image takes up full container width
              // - `h-[250px]` keeps all images at a fixed height
              // - `object-cover` maintains aspect ratio without distortion
              // - `transition duration-300 ease-in-out transform hover:scale-105` adds a smooth zoom effect on hover
            />
          </div>
        ))}
      </div>
    </section>
  );
}
