import { Geist, Geist_Mono } from "next/font/google"; //  Importing Google Fonts (Geist and Geist_Mono) using Next.js built-in font loader
import "./globals.css"; //  Importing global CSS styles (applies to the entire application)
import Layout from "../components/CommonComponents/Layout"; //  Importing the Layout component to wrap all pages
import { Toaster } from "react-hot-toast";

//  Initializing Geist Sans font with custom CSS variable
const geistSans = Geist({
  variable: "--font-geist-sans", //  Storing font in a CSS variable for global use
  subsets: ["latin"], //  Loading only the Latin subset to optimize performance
});

//  Initializing Geist Mono font with custom CSS variable
const geistMono = Geist_Mono({
  variable: "--font-geist-mono", //  Storing font in a CSS variable for global use
  subsets: ["latin"], //  Loading only the Latin subset to optimize performance
});

//  Defining metadata for SEO (Title & Description)
export const metadata = {
  title: "Royal Tour and Travels", //  Sets the default page title
  description: "Welcome to Taj Tour and Travels",
  icons: {
    icon: "/images/main-icon.png", // located in /public/favicon.ico
  },
};

//  Root layout component that wraps all pages
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* <Layout> */}
          <div className="min-h-full bg-gray-50 w-full">{children}</div>
          <Toaster position="top-right" className="h-10" reverseOrder={false} />
        {/* </Layout> */} 
      </body>
    </html>
  );
}

