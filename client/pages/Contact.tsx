import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PlaceholderPage from "./PlaceholderPage";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center">
        <PlaceholderPage
          title="Contact Us"
          description="Have questions or feedback? Get in touch with our support team. Email us at support@learnhub.com or use our contact form to reach out. We typically respond within 24 hours. You can also connect with us on social media for updates and announcements."
          backLink="/"
        />
      </div>
      <Footer />
    </div>
  );
}
