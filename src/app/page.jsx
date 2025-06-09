"use client"; 

import { useState,useEffect } from "react"; //  Importing useState hook for state management (currently commented out)

import About from "../components/CommonComponents/About"; //  Importing the About component (company details, mission, etc.)
import ServiceSection from "../components/CommonComponents/ServiceSection"; //  Importing the ServiceSection component (list of services)

import Packages from "../components/CommonComponents/Packages"; //  Importing the Packages component (tour packages and pricing)
import Gallery from "../components/CommonComponents/Gallery"; //  Importing the Gallery component (photo gallery of past trips)
import Destination from "../components/CommonComponents/Destination"; //  Importing the Destination component (travel destinations)
import EnquiryNow from "../components/CommonComponents/EnquiryNow"; //  Importing the EnquiryNow component (inquiry form for customers)
import CarBusBooking from "../components/CommonComponents/CarBusBooking"; //  Importing the CarBusBooking component (booking system for cars and buses)
import Testimonial from "../components/CommonComponents/Testimonial"; //  Importing the Testimonial component (customer reviews and feedback)
import { useRouter } from "next/navigation"; 
import Layout from "@/components/CommonComponents/Layout";
import { Toaster } from "react-hot-toast"; //  Importing Toaster component for displaying notifications


export default function Home() {
  const router = useRouter();

  useEffect(() => {
    if (window.location.hash) {
      // If URL has a hash (#packages), scroll to the top first
      window.scrollTo({ top: 0, behavior: "smooth" });

      // Delay scrolling to section to ensure page load
      setTimeout(() => {
        const sectionId = window.location.hash.substring(1); // Get the hash (without #)
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 800); // Small delay to prevent jumping too soon
    } else {
      // If no hash, just scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <Layout>
    <div suppressHydrationWarning={true}>
      <Packages />
      <ServiceSection />
      <Destination />
      <EnquiryNow />
      <CarBusBooking />
      <Testimonial />
    </div>
    
    </Layout>
  );
}
