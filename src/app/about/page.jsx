import AboutUs from "../../components/CommonComponents/About";
import ServicesSection from "../../components/CommonComponents/ServiceSection";
import Layout from "@/components/CommonComponents/Layout"; 

export default function About() {
  return (
    <>
      <Layout>
        <AboutUs />
        <ServicesSection />
      </Layout>
    </>
  );
}
