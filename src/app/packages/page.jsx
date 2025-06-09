// Import necessary components and modules
import AwesomePackages from "../../components/AwesomePackages/AwesomePackages"; // Component for displaying tour packages
import EnquiryNow from "../../components/CommonComponents/EnquiryNow"; // Component for the enquiry section
import fs from "fs"; // Node.js File System module to read data from a file
import path from "path"; // Node.js module to handle file paths
import Layout from "@/components/CommonComponents/Layout"; 

// Function to fetch package data from a JSON file (SSG - Static Site Generation)
async function getPackagesData() {
  // Construct the absolute path to the "packages.json" file
  const filePath = path.join(process.cwd(), "src/data/packages.json");

  // Read the JSON file synchronously and store its content as a string
  const jsonData = fs.readFileSync(filePath, "utf-8");

  // Parse the JSON string into a JavaScript object and return it
  return JSON.parse(jsonData);
}

// React component for the "Packages" page (SSG - Static Site Generation)
export default async function Packages() {
  // Fetch tour package data at build time
  const packages = await getPackagesData();

  return (
    <>
      <Layout>
        {/* Display the list of available tour packages */}
        <AwesomePackages tourPackages={packages} />

        {/* Display the enquiry section for users to contact */}
        <EnquiryNow />
      </Layout>
    </>
  );
}
