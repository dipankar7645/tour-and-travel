// Import necessary components and modules
import ServicesSection from "../../components/Service/Service"; // Component for displaying service-related information
import fs from "fs"; // Node.js File System module to read files
import path from "path"; // Node.js module to handle file and directory paths
import Layout from "@/components/CommonComponents/Layout"; // Layout component for consistent page structure
import { Toaster } from "react-hot-toast"; // Notification component for displaying messages

// Function to fetch services data from a JSON file (SSG - Static Site Generation)
async function getServicesData() {
  // Construct the absolute path to the "services.json" file
  const filePath = path.join(process.cwd(), "src/data/services.json");

  // Read the JSON file synchronously and store its content as a string
  const jsonData = fs.readFileSync(filePath, "utf-8");

  // Parse the JSON string into a JavaScript object and return it
  return JSON.parse(jsonData);
}

// React component for the "Services" page (SSG - Static Site Generation)
export default async function Services() {
  // Fetch services data at build time
  const services = await getServicesData();

  return (
    <>
      <Layout>
        {/* Display the services section with fetched data */}
        <ServicesSection services={services} />

      </Layout>
    </>
  );
}
