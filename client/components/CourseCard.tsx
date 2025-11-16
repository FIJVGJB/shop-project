import { Link } from "react-router-dom";
import { Star, Users, Clock, ShoppingCart, CheckCircle } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { getAllCourses } from "@/data/courses";

interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
  thumbnail: string;
  price: number;
  rating: number;
  students: number;
  duration: string;
  category: string;
  isPaid: boolean;
}

export default function CourseCard({
  id,
  title,
  instructor,
  thumbnail,
  price,
  rating,
  students,
  duration,
  category,
  isPaid,
}: CourseCardProps) {
  const { addToCart, isInCart } = useCart();
  const course = getAllCourses().find((c) => c.id === id);
  const inCart = isInCart(id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (course && !inCart) {
      addToCart(course);
    }
  };

  return (
    <Link to={`/courses/${id}`}>
      <div className="group h-full card-glass">
        {/* Thumbnail */}
        <div className="relative h-48 bg-gradient-to-br from-neon-purple/10 to-neon-cyan/10 rounded-lg overflow-hidden mb-4">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3 px-3 py-1 bg-black/70 rounded-full text-xs text-white">
            {category}
          </div>
        </div>

        {/* Content */}
        <h3 className="text-lg font-semibold text-white group-hover:text-neon-cyan transition-colors mb-2 line-clamp-2">
          {title}
        </h3>

        <p className="text-sm text-gray-400 mb-4">{instructor}</p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
          <div className="flex items-center gap-1">
            <Star size={14} className="text-neon-purple" />
            <span>{rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} className="text-neon-cyan" />
            <span>{students.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-gray-500" />
            <span>{duration}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-white/10">
          <div>
            {isPaid ? (
              <div className="text-2xl font-bold text-neon-cyan">
                ${price}
              </div>
            ) : (
              <div className="text-lg font-bold text-neon-purple">Free</div>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={inCart}
            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
              inCart
                ? "bg-green-500/20 text-green-400 border-green-500/50"
                : "bg-neon-purple/20 text-neon-purple border-neon-purple/50 hover:bg-neon-purple/30"
            }`}
          >
            {inCart ? (
              <>
                <CheckCircle size={14} /> In Cart
              </>
            ) : (
              <>
                <ShoppingCart size={14} /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}
