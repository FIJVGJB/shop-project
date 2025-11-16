import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Login() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="card-glass">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">
                Sign In
              </h1>
              <p className="text-gray-400">
                Access your LearnHub account
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-white text-sm font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-semibold mb-2">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50"
                />
              </div>
            </div>

            <button className="w-full py-3 bg-gradient-neon rounded-lg text-white font-bold hover-lift mb-6">
              Sign In
            </button>

            <div className="text-center text-gray-400 text-sm">
              <p>
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="text-neon-cyan hover:text-neon-purple transition-colors"
                >
                  Sign up
                </Link>
              </p>
              <p className="mt-2">
                <Link
                  to="/forgot-password"
                  className="text-neon-cyan hover:text-neon-purple transition-colors"
                >
                  Forgot password?
                </Link>
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 text-center text-xs text-gray-500">
              🔐 AWS Cognito login coming soon
            </div>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
