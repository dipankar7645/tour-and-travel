"use client"; 
import Image from "next/image";
import SectionHeader from "./SectionHeader"; 

// Destinations Array - List of travel destinations (each object contains id, name, and image)
const destinations = [
  {
    id: 1, // Unique identifier for each destination
    name: "Kathmandu, Nepal", 
    image: "/images/Destination.jpg", 
  },
  {
    id: 2,
    name: "Thai Monastery in Lumbini, Nepal",
    image: "/images/Destination2.jpeg",
  },
  {
    id: 3,
    name: "Bhutan Monastery",
    image: "/images/Destination3.jpeg",
  },
  {
    id: 4,
    name: "Pokhara, Nepal",
    image: "/images/Destination4.jpeg",
  },
  {
    id: 5,
    name: "Kathmandu-Nepal, India",
    image: "/images/Destination5.jpg",
  },
  {
    id: 6,
    name: "Nagarkot-Nepal, India",
    image: "/images/Destination6.jpg",
  },
];

// Destination Section Component - Displays popular travel destinations
const DestinationSection = () => {
  return (
    <section id="destination" className="container mx-auto p-4">
      {/* Section Header - Displays the title of the section */}
      <SectionHeader title="Popular Destinations" />

      {/* Destination Grid - Responsive layout with different grid columns for various screen sizes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
        {destinations.map((destination) => ( // Loop through the destinations array
          <div 
            key={destination.id} // Unique key required by React for list rendering
            className="relative group overflow-hidden rounded-lg shadow-lg"
            // Styling: relative positioning, overflow hidden to prevent overflow, rounded corners, shadow effect
          >
            {/* Destination Image Container */}
            <div className="relative w-full h-64">
              <Image
                src={destination.image} // Image source from the destinations array
                alt={destination.name} // Alternative text for accessibility
                layout="fill" // Ensures the image fills the container
                objectFit="cover" // Maintains aspect ratio and covers the full container
                className="transition-transform duration-500 transform group-hover:scale-110"
                // Styling: Smooth zoom-in effect on hover (scales image up by 10%)
              />
            </div>

            {/* Destination Overlay - Appears on hover with the destination name */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-500 flex items-center justify-center">
              {/* Destination Name - Initially hidden, fades in on hover */}
              <h3 className="text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {destination.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DestinationSection;
