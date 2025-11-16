import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Star,
  Users,
  Clock,
  BookOpen,
  CheckCircle,
  ArrowLeft,
  ShoppingCart,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getCourseById } from "@/data/courses";
import { useCart } from "@/contexts/CartContext";

export default function CourseDetail() {
  const { id } = useParams();
  const course = id ? getCourseById(id) : null;
  const { addToCart, isInCart } = useCart();
  const inCart = course ? isInCart(course.id) : false;

  const handleAddToCart = () => {
    if (course) {
      addToCart(course);
    }
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Course Not Found</h1>
          <p className="text-gray-400 mb-8">
            The course you're looking for doesn't exist.
          </p>
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 px-6 py-3 bg-neon-purple text-white rounded-lg font-semibold hover:bg-neon-cyan transition-colors"
          >
            <ArrowLeft size={18} /> Back to Courses
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 text-neon-cyan hover:text-neon-purple transition-colors"
        >
          <ArrowLeft size={18} /> Back to Courses
        </Link>
      </div>

      {/* Hero / Thumbnail */}
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Left: Info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <span className="text-neon-cyan text-sm font-semibold">
                  {course.category}
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
                  {course.title}
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-gray-400 text-lg mb-6"
              >
                {course.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-6 mb-6"
              >
                <div className="flex items-center gap-2">
                  <Star size={18} className="text-neon-purple" />
                  <span className="text-white font-semibold">{course.rating}</span>
                  <span className="text-gray-400">({course.students.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-neon-cyan" />
                  <span className="text-white font-semibold">{course.duration}</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <p className="text-gray-400 mb-2">Instructor</p>
                <p className="text-white text-lg font-semibold">
                  {course.instructor}
                </p>
              </motion.div>
            </div>

            {/* Right: Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="card-glass sticky top-20">
                {/* Thumbnail */}
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-lg mb-6"
                />

                {/* Price */}
                <div className="mb-6">
                  {course.isPaid ? (
                    <div>
                      <div className="text-4xl font-bold text-neon-cyan">
                        ${course.price}
                      </div>
                      <p className="text-gray-400 text-sm mt-1">
                        One-time payment
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="text-3xl font-bold text-neon-purple">
                        Free
                      </div>
                      <p className="text-gray-400 text-sm mt-1">
                        Forever access
                      </p>
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <button
                  onClick={handleAddToCart}
                  disabled={inCart}
                  className={`w-full px-6 py-3 rounded-lg text-white font-bold hover-lift mb-4 flex items-center justify-center gap-2 transition-all ${
                    inCart
                      ? "bg-green-500 cursor-default"
                      : "bg-gradient-neon hover:shadow-lg hover:shadow-neon-purple/50"
                  }`}
                >
                  {inCart ? (
                    <>
                      <CheckCircle size={20} /> Already in Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={20} /> Add to Cart
                    </>
                  )}
                </button>

                {/* What's Included */}
                <div className="border-t border-white/10 pt-6">
                  <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <BookOpen size={18} /> What's Included
                  </h4>
                  <ul className="space-y-3">
                    {course.whatIncluded.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-400 text-sm"
                      >
                        <CheckCircle
                          size={16}
                          className="text-neon-purple mt-0.5 flex-shrink-0"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Chapters Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8">
              Course Chapters
            </h2>
            <div className="space-y-4">
              {course.chapters.map((chapter, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="card-glass flex items-start gap-4 p-4"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-neon-purple/20 border border-neon-purple/50 flex items-center justify-center text-neon-purple font-semibold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold">{chapter.title}</h3>
                  </div>
                  <div className="flex-shrink-0 text-gray-400 text-sm flex items-center gap-1">
                    <Clock size={14} /> {chapter.duration}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
