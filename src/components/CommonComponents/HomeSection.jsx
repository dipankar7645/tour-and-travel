// "use client"; // ✅ Ensures it's a Client Component in Next.js
// import { useState } from "react"; // Import useState for managing content visibility
// import SectionHeader from "./SectionHeader"; // Import Section Header component

// const HeadSection = () => {
//   const [showMore, setShowMore] = useState(false); // State for Read More/Read Less toggle

//   return (
//     <>
//       {/* Home Section */}
//       <section id="home" className="container mx-auto px-4 py-10">
//         {/* Section Header */}
//         <SectionHeader title="Welcome to Taj Tour and Travels" />

//         {/* Paragraph Content */}
//         <div className="text-gray-700 text-lg leading-relaxed">
//           <p>
//             Taj Tour and Travels is one of the <strong>leading travel agencies</strong> in <strong>Gorakhpur (U.P. India)</strong>. 
//             We are the most <strong>reliable and trusted name</strong> in the region, providing <strong>exceptional travel services</strong> for over two decades.
//           </p>

//           <p className="mt-4">
//             We offer <strong>tour packages</strong> for <strong>religious sites, historical landmarks, and scenic destinations</strong> across <strong>India, Nepal, and Bhutan</strong>. 
//             Whether it's a <strong>corporate tour, domestic getaway, international vacation, or a group trip</strong>, we ensure a <strong>seamless travel experience</strong> tailored to your needs.
//           </p>

//           <p className="mt-4">
//             Taj Tour and Travels provides <strong>all types of A/C and Non-A/C vehicles</strong>, ensuring <strong>comfortable travel</strong> for individuals and groups. 
//             In addition to <strong>domestic and international hotel bookings</strong>, we also offer <strong>air ticket reservations and cab bookings</strong> in <strong>India and Nepal</strong>. 
//             We specialize in <strong>customized tour packages</strong> to give you a personalized experience.
//           </p>

//           <p className="mt-4">
//             Established in <strong>1995</strong>, Taj Tour and Travels has emerged as a <strong>strong player</strong> in the <strong>tourist bus service industry</strong> with headquarters in <strong>Gorakhpur</strong>. 
//             Over the last five years, we have expanded significantly, becoming a <strong>prime transport service provider</strong> with a <strong>core team of over 100 experienced and trained professionals</strong>. 
//             Our services extend <strong>nationwide</strong>, particularly in <strong>Central India</strong>, offering a fleet of <strong>well-maintained buses</strong> of various designs and models.
//           </p>

//           <p className="mt-4">
//             Taj Tour and Travels is recognized as one of the <strong>most reliable and trusted travel agencies</strong> in India. 
//             We offer <strong>affordable tour packages</strong> to <strong>stunning locations</strong> across <strong>India and Nepal</strong>. 
//             Our <strong>car rental services</strong> include a variety of vehicles, from <strong>A/C & Non-A/C cars to travelers and luxury transport options</strong>, ensuring a smooth journey. 
//             We <strong>plan your tours according to your preferences</strong>, offering comfort and convenience.
//           </p>

//           <p className="mt-4">
//             At Taj Tour and Travels, we are committed to <strong>delivering the best travel experience</strong> to our clients. 
//             We value <strong>cultural diversity and respect all religions</strong>, striving to provide <strong>high-quality services</strong> that cater to every traveler's needs. 
//             Our goal is to make your journey <strong>memorable, comfortable, and truly enjoyable</strong>.
//           </p>

//           {/* Read More / Read Less Toggle */}
//           <div className="mt-6">
//             <button
//               className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
//               onClick={() => setShowMore(!showMore)}
//             >
//               {showMore ? "Read Less" : "Read More"}
//             </button>

//             {/* Hidden Additional Content */}
//             {showMore && (
//               <div className="mt-4 text-gray-700">
//                 <p>
//                   Taj Tour and Travels offers <strong>customized tour plans</strong> that fit your budget and needs. 
//                   We provide services across India and Nepal, ensuring a <strong>safe, reliable, and joyful journey</strong> with our expert team.
//                 </p>
//                 <p className="mt-2">
//                   Contact us today to <strong>plan your dream travel</strong> experience with the best-in-class hospitality and service.
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default HeadSection;
