import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpen,
  Settings,
  LogOut,
  Home,
  BarChart3,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Dashboard() {
  const dashboardLinks = [
    {
      title: "My Courses",
      description: "View and continue your learning journey",
      href: "/dashboard/courses",
      icon: BookOpen,
      color: "from-neon-purple",
    },
    {
      title: "Settings",
      description: "Manage your account and preferences",
      href: "/dashboard/settings",
      icon: Settings,
      color: "from-neon-cyan",
    },
    {
      title: "Analytics",
      description: "Track your learning progress",
      href: "#",
      icon: BarChart3,
      color: "from-blue-500",
      disabled: true,
    },
    {
      title: "Admin Panel",
      description: "Manage courses and users",
      href: "/dashboard/admin",
      icon: Users,
      color: "from-orange-500",
      requiresAdmin: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                Welcome Back!
              </h1>
              <p className="text-gray-400">
                Manage your courses and learning progress
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white transition-colors"
            >
              <Home size={18} /> Home
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dashboardLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.disabled ? "#" : link.href}
                    onClick={(e) => {
                      if (link.disabled) e.preventDefault();
                    }}
                    className={`block card-glass h-full ${
                      link.disabled ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    <div
                      className={`bg-gradient-to-br ${link.color} to-transparent w-12 h-12 rounded-lg mb-4 flex items-center justify-center`}
                    >
                      <Icon size={24} className="text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {link.title}
                      {link.disabled && (
                        <span className="ml-2 text-xs text-gray-500">
                          (Coming Soon)
                        </span>
                      )}
                      {link.requiresAdmin && (
                        <span className="ml-2 text-xs text-orange-400">
                          (Admin Only)
                        </span>
                      )}
                    </h3>
                    <p className="text-gray-400">{link.description}</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 text-center"
          >
            <button className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-gray-300 rounded-lg hover:border-destructive/50 hover:text-destructive transition-colors">
              <LogOut size={18} /> Sign Out
            </button>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
