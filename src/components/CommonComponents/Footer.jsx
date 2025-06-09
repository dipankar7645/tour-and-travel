import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

import Image from "next/image";
import Link from "next/link";

// Footer Component
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">
      {/* Footer Container - Divided into 3 sections for layout */}
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Information Section */}
        <div>
          <h3 className="text-xl font-bold">ROYAL TAJ TOUR AND TRAVELS</h3>
          {/* Company Description */}
          <p className="mt-2">
            Royal Taj Tour and Travels is one of the leading travel agencies in
            New Delhi (India). We are the most reliable and trusted name in the
            industry.
          </p>

          {/* === Certifications Section START === */}
          {/*
          <h3 className="mt-4 font-semibold">Certified with</h3>
          <div className="flex space-x-3 mt-2">
            <Image
              src="/images/Certified_logo.png"
              alt="ISO 9001"
              width={50}
              height={50}
            />
            <Image
              src="/images/Gst.png"
              alt="GST"
              width={50}
              height={50}
            />
            <Image
              src="/images/Uplabour.jpg"
              alt="Labour Department"
              width={50}
              height={50}
            />
          </div>
          */}
          {/* === Certifications Section END === */}
        </div>

        {/* Quick Links Section */}
        <div>
          <h2 className="text-lg font-semibold">Company</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/home" className="hover:text-green-500">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-green-500">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contactus" className="hover:text-green-500">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/packages" className="hover:text-green-500">
                Packages
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-green-500">
                Service
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-green-500">
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Information Section */}
        <div>
          <h2 className="text-lg font-semibold">Contact</h2>
          <p className="mt-4 flex items-center">
            <FaMapMarkerAlt className="mr-4" />
            Shop No:- 62, Opposite Rana Hospital, Rail Vihar, Medical Road,
            New Delhi, India - 110092
          </p>
          <p className="mt-3 flex items-center">
            <FaPhoneAlt className="mr-4" />
            +91 9955141652, +91 8002848752
          </p>
          <p className="mt-3 flex items-center">
            <FaEnvelope className="mr-4" />
            royaltravel2008@gmail.com
          </p>
          <div className="flex space-x-4 mt-4">
            <Link href="#" className="text-gray-600 hover:text-pink-500">
              <FaInstagram size={28} />
            </Link>
            <Link href="#" className="text-gray-600 hover:text-blue-500">
              <FaFacebook size={28} />
            </Link>
            <Link href="#" className="text-gray-600 hover:text-red-500">
              <FaYoutube size={28} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="text-center mt-6 border-t border-gray-700 pt-4">
        <p>© Royal Taj Tour & Travels, All Rights Reserved.</p>
      </div>

      {/* WhatsApp Floating Button */}
      <Link
        href="https://wa.me/+919955141652"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition"
      >
        <FaWhatsapp size={24} />
      </Link>
    </footer>
  );
}
