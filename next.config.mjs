/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: "export", // Required for static export
  images: {
    unoptimized: true, // Disable Next.js image optimization (required for static export)
  },
  compress: true, // Enable compression for better performance
};

export default nextConfig;
