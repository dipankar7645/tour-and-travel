import Image from "next/image"; // next.js otimized image component
import Link from "next/link"; // next.js link component for internal navigation
import SectionHeader from "./SectionHeader"; // Import Section Header component

const CarBusBooking = () => {
  return (
    <section id="booking" className="my-6 text-center px-4">
      {/* Styled Heading */}
      <SectionHeader title="CAR/BUS Booking" />

      {/* Image */}
      <div className="mt-10 flex justify-center">
        <div className="relative w-full max-w-4xl">
          <Image
            src="/images/vehical-booking.png" // Update with actual path
            alt="Car and Bus Booking"
            width={900}
            height={450}
            className="rounded-lg shadow-lg transition-transform duration-300 transform hover:scale-105"
          />
        </div>
      </div>

      {/* Book Now Button */}

      <div className="mt-10">
        <Link href="/booking">
          <button className="px-6 py-3 bg-green-600 text-white rounded-full text-lg font-semibold hover:bg-green-700 transition shadow-lg">
            Book Now
          </button>
        </Link>
      </div>
    </section>
  );
};

export default CarBusBooking;
