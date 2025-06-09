"use client"; //  Ensures it's a Client Component in Next.js (Required for useState)

import { useState } from "react"; //  Importing React's useState hook to manage active section state
import TopBar from "./TopBar"; //  Importing the TopBar component (likely contains contact details, links, etc.)
import Navbar from "./Navbar"; //  Importing the Navbar component (navigation menu)
import Footer from "./Footer"; //  Importing the Footer component (bottom section with links, copyright, etc.)
import Hero from "./Hero"; //  Importing the Hero section (main banner area, could contain an image or heading)

export default function Layout({ children }) {
  //  Layout component that wraps around all pages
  const [activeSection, setActiveSection] = useState("All"); //  Default state to manage active section in navigation

  return (
    <div suppressHydrationWarning={true}>
      {" "}
      {/*  Prevents hydration errors in Next.js (especially for server-side rendering) */}
      {/*  Top Navigation Section */}
      <TopBar />{" "}
      {/*  Renders the top navigation bar (could include social links, phone, etc.) */}
      {/*  Main Navigation Menu */}
      <Navbar
        setActiveSection={setActiveSection}
        activeSection={activeSection}
      />{" "}
      {/*  Navbar component with state-controlled active section */}
      {/*  Hero Section (Main Banner Area) */}
      <Hero />{" "}
      {/*  Displays the Hero section, possibly with a call-to-action and background image */}
      {/*  Main Content Section - Wraps around the children (Dynamic Page Content) */}
      <main>{children}</main>{" "}
      {/*  This is where the page-specific content will be displayed */}
      {/*  Footer Section */}
      <Footer />{" "}
      {/*  Renders the Footer with links, contact info, and copyright details */}
    </div>
  );
}
