// Import necessary components and modules
import ImageGallery from "../../components/CommonComponents/Gallery"; // Component to display images
import EnquiryNow from "../../components/CommonComponents/EnquiryNow"; // Component for the enquiry section
import fs from "fs"; // Node.js module to read files
import path from "path"; // Node.js module to handle file paths
import Layout from "@/components/CommonComponents/Layout"; 

// Define an async function to fetch image data (SSG)
async function getImagesData() {
  // Get the absolute path of the JSON file that contains the image data
  const filePath = path.join(process.cwd(), "src/data/gallery.json");

  // Read the JSON file synchronously (blocking operation)
  const jsonData = fs.readFileSync(filePath, "utf-8");

  // convert the JSON data into a JavaScript object
  const data = JSON.parse(jsonData);

  // Return the image data as an array (to prevent errors)
  return data.images || [];
}

// Define the Gallery page component (Static Site Generation)
export default async function Gallery() {
  // Fetch data at build time (SSG)
  const images = await getImagesData();

  return (
    <>
      <Layout>
        {/* Display the gallery of images */}
        <ImageGallery images={images} />

        {/* Display the enquiry section */}
        <EnquiryNow />
      </Layout>
    </>
  );
}
