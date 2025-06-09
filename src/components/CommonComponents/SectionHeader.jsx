"use client"; // ✅ Ensures it works in Next.js client components

const SectionHeader = ({ title }) => {
  return (
    <div className="text-center py-2">
      <h2
        className={`text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-green-100 to-green-800`}
      >
        {title}
      </h2>
      <div className={`w-16 h-1 bg-blue-500 mx-auto mt-1 rounded`}></div>
    </div>
  );
};

export default SectionHeader;
