"use client"; //  Ensures it's a Client Component in Next.js
import { useState } from "react"; 
import SectionHeader from "../CommonComponents/SectionHeader"; 

const HeadSection = () => {
  const [showMore, setShowMore] = useState(false); 

  return (
    <>
      {/* Home Section */}
      <section id="home" className="container mx-auto p-4 scroll-mt-12">
        {/* Section Header */}
        <SectionHeader title="Welcome to Royal Taj Tour and Travels" />

        {/* Paragraph Content */}
        <div className="text-gray-700 text-lg leading-relaxed px-16 py-5">
          <p>
            Royal Tour and Travels is one of the <strong>leading travel agencies</strong> in <strong>New Delhi (India)</strong>. 
            We are the most <strong>reliable and trusted name</strong> in the region, providing <strong>exceptional travel services</strong> for over two decades.
          </p>

          <p className="mt-4">
            We offer <strong>tour packages</strong> for <strong>religious sites, historical landmarks, and scenic destinations</strong> across <strong>India, Nepal, and Bhutan</strong>. 
            Whether it's a <strong>corporate tour, domestic getaway, international vacation, or a group trip</strong>, we ensure a <strong>seamless travel experience</strong> tailored to your needs.
          </p>

          <p className="mt-4">
            Royal Tour and Travels provides <strong>all types of A/C and Non-A/C vehicles</strong>, ensuring <strong>comfortable travel</strong> for individuals and groups. 
            In addition to <strong>domestic and international hotel bookings</strong>, we also offer <strong>air ticket reservations and cab bookings</strong> in <strong>India and Nepal</strong>. 
            We specialize in <strong>customized tour packages</strong> to give you a personalized experience.
          </p>

          <p className="mt-4">
            Established in <strong>1995</strong>, Royal Tour and Travels has emerged as a <strong>strong player</strong> in the <strong>tourist bus service industry</strong> with headquarters in <strong>New Delhi</strong>. 
            Over the last five years, we have expanded significantly, becoming a <strong>prime transport service provider</strong> with a <strong>core team of over 100 experienced and trained professionals</strong>. 
            Our services extend <strong>nationwide</strong>, particularly in <strong>Central India</strong>, offering a fleet of <strong>well-maintained buses</strong> of various designs and models.
          </p>

          <p className="mt-4">
            Royal Tour and Travels is recognized as one of the <strong>most reliable and trusted travel agencies</strong> in India. 
            We offer <strong>affordable tour packages</strong> to <strong>stunning locations</strong> across <strong>India and Nepal</strong>. 
            Our <strong>car rental services</strong> include a variety of vehicles, from <strong>A/C & Non-A/C cars to travelers and luxury transport options</strong>, ensuring a smooth journey. 
            We <strong>plan your tours according to your preferences</strong>, offering comfort and convenience.
          </p>

          <p className="mt-4">
            At Royal Tour and Travels, we are committed to <strong>delivering the best travel experience</strong> to our clients. 
            We value <strong>cultural diversity and respect all religions</strong>, striving to provide <strong>high-quality services</strong> that cater to every traveler's needs. 
            Our goal is to make your journey <strong>memorable, comfortable, and truly enjoyable</strong>.
          </p>

          <p className="mt-4">
          Royal Tour and Travels takes pride in offering <strong>tailor-made travel solutions</strong> that cater to every traveler's preferences, ensuring hassle-free trips with well-planned itineraries. 
          Our dedicated <strong>24/7 customer support ensures prompt </strong>assistance at every stage of your journey, making travel worry-free and enjoyable. We also provide special pilgrimage tours to destinations like Vaishno Devi, Char Dham Yatra, Lumbini, and Muktinath, ensuring a spiritually fulfilling experience. 
          With a commitment to safety, we ensure all our vehicles are well-maintained and GPS-equipped for a secure and smooth journey. Our extensive network of partner hotels, guides, and transport services allows us to provide the best deals, ensuring affordability without compromising quality.
          </p>

          {/* Read More / Read Less Toggle */}
          <div className="mt-6">
            <button
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? "Read Less" : "Read More..."}
            </button>

            {/* Hidden Additional Content */}
            {showMore && (
              <div className="mt-4 text-gray-700">
                <p>
                  Royal Tour and Travels offers <strong>customized tour plans</strong> that fit your budget and needs. 
                  We provide services across India and Nepal, ensuring a <strong>safe, reliable, and joyful journey</strong> with our expert team.
                </p>
                <p className="mt-2">
                  Contact us today to <strong>plan your dream travel</strong> experience with the best-in-class hospitality and service.
                </p>

                <p className="mt-2">
                Royal Tour and Travels goes the extra mile to provide <strong> personalized itineraries,</strong> ensuring you experience the best of every destination. 
                Our <strong> expert travel consultants </strong> assist in planning your trip, from selecting accommodations to arranging sightseeing tours. 
                We also offer <strong>special discounts </strong> on group bookings and seasonal packages, making travel more affordable and convenient. 
                With our trusted local partnerships, we guarantee <strong> seamless transport, guided tours, and comfortable stays</strong>. 
                Whether you're planning a family vacation, or adventure trip, we are here to make your journey unforgettable.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default HeadSection;
