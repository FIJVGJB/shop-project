import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PlaceholderPage from "./PlaceholderPage";

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center">
        <PlaceholderPage
          title="About Us"
          description="LearnHub is dedicated to providing high-quality courses and digital products to empower learners worldwide. We believe in accessible education and fostering a community of lifelong learners. Our mission is to connect experts with aspiring individuals to share knowledge and drive innovation."
          backLink="/"
        />
      </div>
      <Footer />
    </div>
  );
}
