import Link from "next/link"; // next.js link component for internal navigation
import Image from "next/image"; // next.js otimized image component
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa"; 
import Logo from "./Logo"; 

// creating Topbar component
const TopBar = () => {
  return (
    <div className="bg-gray-900 text-white py-2">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4 md:px-6 space-y-2 md:space-y-0">
        {/* Left: Logo */}
        <div className="flex items-center justify-center md:justify-start w-full md:w-auto">
          <Logo />
        </div>

        {/* Middle: Contact Info (Stacked on small screens) */}
        <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <FaPhoneAlt className="text-green-400" />
            <Link href="tel:8002848752" className="hover:underline"></Link>

            <span>+91 9955141652, +91 8002848752</span>
          </div>
          <div className="flex items-center space-x-2">
            <FaEnvelope className="text-green-400" />
            <span>royaltravels2008@gmail.com</span>
          </div>
        </div>

        {/* Right: Social Icons */}
        <div className="flex space-x-4">
          <Link
            href="#"
            className="text-gray-300 hover:text-blue-500 transition"
            aria-label="Follow us on Twitter"
          >
            <FaTwitter size={22} alt="Twitter Icon" />
          </Link>
          <Link
            href="#"
            className="text-gray-300 hover:text-blue-700 transition"
            aria-label="Follow us on Facebook"
          >
            <FaFacebookF size={22} />
          </Link>
          <Link
            href="#"
            className="text-gray-300 hover:text-pink-500 transition"
            aria-label="Follow us on Instagram"
          >
            <FaInstagram size={22} />
          </Link>
        </div>
      </div>
  
    </div>
  );
};

export default TopBar;
