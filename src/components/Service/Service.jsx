"use client";
import { useState } from "react";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import SectionHeader from "../CommonComponents/SectionHeader";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ServicesSection({ services }) {
  const [showMail, setShowMail] = useState(false);
  
  const router = useRouter();

  // Scroll to "Enquiry Now" section when clicking the Enquiry button
  const handleEnquiryClick = () => {
    const enquirySection = document.getElementById("enquiry-now");
    if (enquirySection) {
      enquirySection.scrollIntoView({ behavior: "smooth" });
      router.push("/enquiry");
    }
  };

  // WhatsApp click function
  const handleWhatsAppClick = () => {
    setShowMail(true);
    setTimeout(() => {
      setShowMail(false);
    }, 4000);
    window.location.href = "https://wa.me/9955141652";
  };

  return (
    <section id="services" className="container mx-auto p-4 scroll-mt-14">
      {/* Section Header */}
      <SectionHeader title="Our Services" />

      {/* ✅ Responsive Grid: Consistent Alignment with Flex */}
      <div className="grid grid-cols-1 gap-6 mt-6">
        {services.map((service) => (
          <div 
            key={service.id} 
            className="bg-white shadow-lg rounded-lg p-6 transition-all duration-300 hover:shadow-2xl flex flex-col md:flex-row items-start md:items-center md:space-x-6"
          >
            {/* ✅ Image: Consistent size and alignment */}
            <div className="md:w-2/5 w-full">
              <Image
                src={service.image}
                alt={service.title}
                width={400}
                height={250}
                className="rounded-lg object-cover w-full h-auto transition-transform hover:scale-105"
              />
              
              {/* Contact Section (Aligned and Wrapped Properly) */}
              <div className="flex justify-center items-center space-x-3 mt-6">
                {/* Phone Button */}
                <a
                  href="tel:9955141652"
                  className="flex items-center px-4 py-2 bg-gray-900 text-white rounded-md text-sm hover:bg-gray-700 transition"
                >
                  <FaPhoneAlt className="mr-2" /> Call
                </a>

                {/* WhatsApp Button */}
                <button
                  onClick={handleWhatsAppClick}
                  className="flex items-center px-4 py-2 bg-green-500 text-white rounded-md text-sm hover:bg-green-600 transition"
                >
                  <FaWhatsapp className="mr-2" /> 9955141652
                </button>

                {/* Enquiry Button */}
                <button
                  className="flex items-center px-4 py-2 bg-gray-800 text-white rounded-md text-sm hover:bg-gray-700 transition"
                  onClick={handleEnquiryClick}
                >
                  <FaEnvelope className="mr-2" /> Enquiry
                </button>
              </div>
            </div>

            {/* ✅ Text Content: Consistent width and alignment */}
            <div className="md:w-3/5 w-full text-left">
              <h5 className="text-lg sm:text-xl font-semibold text-gray-900">{service.title}</h5>
              <p className="text-gray-700 text-sm sm:text-base mt-2">{service.description}</p>
              
              <ul className="list-none text-gray-700 text-sm sm:text-base mt-2">
                {service.details.keyBenefits.map((benefit, index) => (
                  <li key={index}>
                    <strong>{benefit.feature}:</strong> {benefit.description}
                  </li>
                ))}
              </ul>

            </div>
          </div>
        ))}
      </div>

      {/* Enquiry Now Section */}
      <div id="enquiry-now" className="mt-12 p-6 bg-gray-100 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-900">Enquiry Now</h2>
        <p className="text-gray-600 mt-2">
          Fill out the form below, and we will get in touch with you shortly.
        </p>
        {/* Add enquiry form here */}
      </div>

      {/* Show Mailto Option */}
      {showMail && (
        <div className="fixed bottom-5 left-5 bg-blue-600 text-white px-4 py-2 rounded-md shadow-lg transition-opacity duration-300">
          <a href="mailto:tajtravels2015@gmail.com">tajtravels2015@gmail.com</a>
        </div>
      )}
    </section>
  );
}
