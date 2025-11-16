import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";

// Pages
import Index from "./pages/Index";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";
import PlaceholderPage from "./pages/PlaceholderPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PlaceholderPage title="Privacy Policy" description="At LearnHub, we are committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information. We collect data only to improve your learning experience and provide better services. Your data is never sold to third parties. We use industry-standard encryption to protect your information." backLink="/" />} />
          <Route path="/terms-of-service" element={<PlaceholderPage title="Terms of Service" description="By using LearnHub, you agree to these terms and conditions. Our platform is provided as-is for educational purposes. Users must be at least 13 years old to access our services. You are responsible for maintaining the confidentiality of your account. Unauthorized use or reproduction of content is prohibited. LearnHub reserves the right to modify these terms at any time." backLink="/" />} />
          <Route path="/cookies-policy" element={<PlaceholderPage title="Cookies Policy" description="LearnHub uses cookies to enhance your browsing experience and analyze platform usage. These cookies help us remember your preferences, improve site performance, and deliver personalized content. You can control cookie settings through your browser. Essential cookies are required for core functionality, while optional cookies improve user experience. By using our platform, you consent to our use of cookies." backLink="/" />} />

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected Routes (Dashboard) */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/courses" element={<NotFound />} />
          <Route path="/dashboard/settings" element={<NotFound />} />
          <Route path="/dashboard/admin" element={<NotFound />} />

          {/* Cart */}
          <Route path="/cart" element={<Cart />} />

          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </CartProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
