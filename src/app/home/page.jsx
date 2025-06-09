"use client"; // ✅ Client Component

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Packages from "../../components/CommonComponents/Packages";
import ServiceSection from "../../components/CommonComponents/ServiceSection";
import Destination from "../../components/CommonComponents/Destination";
import EnquiryNow from "../../components/CommonComponents/EnquiryNow";
import CarBusBooking from "../../components/CommonComponents/CarBusBooking";
import Testimonial from "../../components/CommonComponents/Testimonial";
import Layout from "@/components/CommonComponents/Layout";
import { Toaster } from "react-hot-toast";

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
