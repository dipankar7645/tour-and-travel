"use client"; //  Ensures it's a Client Component in Next.js

import { useState, useEffect } from "react"; // Import React hooks for state management and lifecycle handling
import SectionHeader from "../CommonComponents/SectionHeader"; // Import a reusable section header component
import toast from "react-hot-toast";

const BookingPage = () => {
  const [hasMounted, setHasMounted] = useState(false); // State to check if the component has mounted

  useEffect(() => {
    setHasMounted(true); // Set hasMounted to true once the component is mounted
  }, []); // Runs only once after the initial render

  // Define state for form data
  const [formData, setFormData] = useState({
    pickupDestination: "", 
    destination: "", 
    travelDate:new Date().toISOString().split('T')[0],
    travelTime:new Date().toTimeString().split(' ')[0].slice(0, 5),
    travelType: "", 
    firstName: "", 
    lastName: "", 
    email: "", 
    phone: "", 
  });

  // Function to update form data when user inputs values
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Check if the first four fields are filled before enabling Travel Type selection
  const isTravelTypeEnabled =
    formData.pickupDestination && 
    formData.destination && 
    formData.travelDate && 
    formData.travelTime;

  // Check if Travel Type is selected to show the User Information form
  const isFormVisible = isTravelTypeEnabled && formData.travelType;

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (Object.values(formData).some((value) => value.trim() === "")) {
      toast.error("Please fill in all fields before confirming your booking.");
      return;
    }
  
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
  
      const data = await res.json();
  
      if (res.ok) {
        
        setFormData({
          pickupDestination: "",
          destination: "",
          travelDate: "",
          travelTime: "",
          travelType: "",
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
        });
        toast.success("Booking Confirmed! We will contact you soon.");
      } else {
        toast.error("Booking failed: " + data.error);
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
    }
  };
  

  // Prevents React hydration mismatch issue by rendering only after mounting
  if (!hasMounted) {
    return <div className="text-center text-gray-500">Loading...</div>;
  }

  return (
    <div className="min-h-full flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="bg-white shadow-2xl rounded-lg p-8 max-w-2xl w-[70%]">
        {/* Header Section */}
        <SectionHeader title="Book Your Royal Ride" />

        <p className="text-gray-600 text-center mt-2 text-lg">
          Fill in the details below to book your ride.
        </p>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          
          {/* Pickup & Drop-Off Destinations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-8">
            <div>
              <label className="block text-gray-800 font-semibold">Pickup Destination</label>
              <input
                type="text"
                name="pickupDestination"
                value={formData.pickupDestination}
                onChange={handleChange}
                required
                className="w-full mt-2 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter pickup location"
              />
            </div>

            <div>
              <label className="block text-gray-800 font-semibold">Drop-Off Destination</label>
              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                required
                className="w-full mt-2 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter drop-off location"
              />
            </div>
          </div>

          {/* Travel Date & Travel Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-8">
            <div>
              <label className="block text-gray-800 font-semibold">Travel Date</label>
              <input
                type="date"
                name="travelDate"
                value={formData.travelDate}
                onChange={handleChange}
                required
                className="w-full mt-2 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-gray-800 font-semibold">Travel Time</label>
              <input
                type="time"
                name="travelTime"
                value={formData.travelTime}
                onChange={handleChange}
                required
                className="w-full mt-2 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          {/* Travel Type (Enabled only after first four fields are filled) */}
          {isTravelTypeEnabled && (
            <div className="px-8">
              <label className="block text-gray-800 font-semibold">Travel Type</label>
              <select
                name="travelType"
                value={formData.travelType}
                onChange={handleChange}
                required
                className="w-full mt-2 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Select Travel Type</option>
                <option value="Car">Car</option>
                <option value="Bus">Bus</option>
              </select>
            </div>
          )}

          {/* User Information (Appears After Travel Type is Selected) */}
          {isFormVisible && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-8">
              <div>
                <label className="block text-gray-800 font-semibold">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full mt-2 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter first name"
                />
              </div>
              <div>
                <label className="block text-gray-800 font-semibold">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full mt-2 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter last name"
                />
              </div>
              <div>
                <label className="block text-gray-800 font-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full mt-2 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter Email"
                />
              </div>
              <div>
                <label className="block text-gray-800 font-semibold">Mobile Number</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full mt-2 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter Mobile Number"
                />
              </div>
            </div>
          )}

          {/* Confirm Booking Button */}
          {isFormVisible && (
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition duration-300 shadow-lg mt-8"
            >
              Confirm Booking
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default BookingPage;
