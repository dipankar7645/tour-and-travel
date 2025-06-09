import Image from "next/image"; // next.js otimized image component

const Logo = () => {
  return (
    <div className="flex items-center space-x-3">
      {/* Logo Image */}
      <Image
        src="/images/Royal Logo.webp"
        alt="Royal Tour and Travels Logo"
        width={50}
        height={50}
        className="rounded-lg"
      />

      {/* Title and Registration Details */}
      <div>
        <h1 className="text-white text-lg md:text-3xl font-bold py-1 md:py-1">
          Royal Tour and Travels
        </h1>
        <p className="text-green-400 text-sm md:text-base">
          Reg. No: 166540, ISO 6001:2008
        </p>
      </div>
    </div>
  );
};
export default Logo;
