import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
  backLink?: string;
}

export default function PlaceholderPage({
  title,
  description,
  backLink = "/",
}: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 mx-auto mb-6 bg-gradient-neon rounded-lg flex items-center justify-center">
          <span className="text-3xl">🚀</span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">{title}</h1>
        <p className="text-gray-400 text-lg mb-8">{description}</p>
        <Link
          to={backLink}
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-neon rounded-lg text-white font-semibold hover-lift"
        >
          <ArrowLeft size={18} /> Back
        </Link>
      </div>
    </div>
  );
}
