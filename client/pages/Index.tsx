import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Zap, Users, Award, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { getAllCourses, getAllCategories } from "@/data/courses";

export default function Index() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Featured courses - get 6 courses
  const allCourses = getAllCourses();
  const featuredCourses = allCourses.slice(0, 6);

  const stats = [
    { label: "Active Learners", value: "50K+", icon: Users },
    { label: "Courses", value: "500+", icon: Award },
    { label: "Instructors", value: "100+", icon: Zap },
    { label: "Growth Rate", value: "40%", icon: TrendingUp },
  ];

  const testimonials = [
    {
      name: "Jordan Smith",
      role: "Frontend Developer",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      text: "LearnHub transformed my career. The advanced React course was exactly what I needed to land a senior position.",
    },
    {
      name: "Sofia Martinez",
      role: "Product Designer",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      text: "The design system course helped me create better, more consistent interfaces. Highly recommend!",
    },
    {
      name: "David Lee",
      role: "Full Stack Engineer",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      text: "Premium content at an unbeatable price. The instructors really know their stuff.",
    },
  ];

  const categoryList = getAllCategories();
  const colors = [
    "from-neon-purple",
    "from-neon-cyan",
    "from-blue-500",
    "from-green-500",
    "from-pink-500",
    "from-orange-500",
    "from-red-500",
    "from-indigo-500",
  ];
  const categories = categoryList.map((cat, idx) => ({
    name: cat,
    color: colors[idx % colors.length],
    count: allCourses.filter((c) => c.category === cat).length,
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
        {/* Animated background gradient */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="mb-6 inline-block px-4 py-2 bg-neon-purple/10 border border-neon-purple/30 rounded-full">
              <span className="text-neon-cyan text-sm font-semibold">
                🚀 Welcome to LearnHub
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Learn from{" "}
              <span className="bg-gradient-to-r from-neon-purple to-neon-cyan bg-clip-text text-transparent">
                Industry Experts
              </span>
            </h1>

            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Master in-demand skills with premium courses created by seasoned
              professionals. Start your journey to career success today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/courses"
                className="px-8 py-4 bg-gradient-neon rounded-lg text-white font-bold text-lg hover-lift flex items-center justify-center gap-2"
              >
                Explore Courses <ArrowRight size={20} />
              </Link>
              <button className="px-8 py-4 border border-neon-cyan/50 text-neon-cyan rounded-lg font-bold text-lg hover:bg-neon-cyan/10 transition-colors flex items-center justify-center gap-2">
                <Play size={20} /> Watch Demo
              </button>
            </div>

            {/* Scroll indicator */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex justify-center"
            >
              <div className="text-gray-500 text-sm">Scroll to explore</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card-glass text-center"
              >
                <Icon className="w-8 h-8 mx-auto text-neon-cyan mb-3" />
                <div className="text-3xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Featured Courses
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Hand-picked courses from top instructors to help you reach your
              goals faster.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {featuredCourses.map((course) => (
              <motion.div key={course.id} variants={itemVariants}>
                <CourseCard {...course} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/courses"
              className="px-6 py-3 border border-neon-purple/50 text-neon-purple rounded-lg font-semibold hover:bg-neon-purple/10 transition-colors inline-flex items-center gap-2"
            >
              View All Courses <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Browse Categories
            </h2>
            <p className="text-gray-400 text-lg">
              Find the perfect course for your learning path
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {categories.map((category, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Link
                  to={`/courses?category=${encodeURIComponent(category.name)}`}
                  className={`block p-6 rounded-lg glass border border-white/10 hover:border-neon-purple/50 transition-all duration-300 group`}
                >
                  <div className={`bg-gradient-to-r ${category.color} to-transparent w-12 h-12 rounded-lg mb-4 group-hover:scale-110 transition-transform`} />
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {category.count} courses
                  </p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Loved by Learners
            </h2>
            <p className="text-gray-400 text-lg">
              Join thousands of students transforming their careers
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card-glass"
              >
                <p className="text-gray-300 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <p className="text-white font-semibold">
                      {testimonial.name}
                    </p>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card-glass border-neon-purple/50 text-center p-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Learning?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Join our community and get access to premium courses, exclusive
              content, and expert mentorship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="px-8 py-4 bg-gradient-neon rounded-lg text-white font-bold text-lg hover-lift"
              >
                Create Free Account
              </Link>
              <Link
                to="/courses"
                className="px-8 py-4 border border-neon-cyan/50 text-neon-cyan rounded-lg font-bold text-lg hover:bg-neon-cyan/10 transition-colors"
              >
                Browse Courses
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
