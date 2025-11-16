import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trash2, ArrowLeft, ShoppingCart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";

export default function Cart() {
  const { items, totalPrice, removeFromCart, clearCart } = useCart();

  const handleProceedToCheckout = () => {
    alert(
      "Checkout flow would be implemented here with Stripe integration. Total: $" +
        totalPrice.toFixed(2)
    );
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex-1">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-neon-cyan hover:text-neon-purple transition-colors"
          >
            <ArrowLeft size={18} /> Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          // Empty Cart
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-neon rounded-full flex items-center justify-center">
              <ShoppingCart size={48} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Your Cart is Empty
            </h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Browse our collection of courses and add them to your cart to get
              started learning.
            </p>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-neon rounded-lg text-white font-bold hover-lift"
            >
              <ShoppingCart size={20} /> Browse Courses
            </Link>
          </motion.div>
        ) : (
          // Cart Items
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2"
            >
              <h2 className="text-2xl font-bold text-white mb-6">
                Shopping Cart ({items.length} {items.length === 1 ? "item" : "items"})
              </h2>

              <div className="space-y-4">
                {items.map((item, index) => (
                  <motion.div
                    key={item.course.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card-glass flex gap-4 p-4"
                  >
                    {/* Thumbnail */}
                    <div className="w-24 h-24 flex-shrink-0">
                      <img
                        src={item.course.thumbnail}
                        alt={item.course.title}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            to={`/courses/${item.course.id}`}
                            className="text-lg font-semibold text-white hover:text-neon-cyan transition-colors block"
                          >
                            {item.course.title}
                          </Link>
                          <p className="text-gray-400 text-sm mt-1">
                            by {item.course.instructor}
                          </p>
                          <div className="flex items-center gap-2 mt-2 text-sm text-gray-400">
                            <span className="bg-neon-purple/20 px-2 py-1 rounded">
                              {item.course.category}
                            </span>
                            <span>•</span>
                            <span>{item.course.duration}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.course.id)}
                          className="p-2 text-gray-400 hover:text-destructive transition-colors"
                          title="Remove from cart"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="mt-4 flex items-center justify-between">
                        <div>
                          {item.course.isPaid ? (
                            <div className="text-2xl font-bold text-neon-cyan">
                              ${item.course.price.toFixed(2)}
                            </div>
                          ) : (
                            <div className="text-2xl font-bold text-neon-purple">
                              FREE
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Clear Cart Button */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                onClick={clearCart}
                className="mt-6 text-destructive hover:text-red-500 transition-colors text-sm font-semibold"
              >
                Clear Cart
              </motion.button>
            </motion.div>

            {/* Summary Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="card-glass sticky top-20">
                <h3 className="text-xl font-bold text-white mb-6">
                  Order Summary
                </h3>

                {/* Breakdown */}
                <div className="space-y-3 mb-6 pb-6 border-b border-white/10">
                  {items.map((item) => (
                    <div
                      key={item.course.id}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-gray-400 truncate">
                        {item.course.title.substring(0, 30)}...
                      </span>
                      <span className="text-white font-semibold">
                        {item.course.isPaid
                          ? `$${item.course.price.toFixed(2)}`
                          : "FREE"}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Tax</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>

                  <div className="border-t border-white/10 pt-3 flex justify-between">
                    <span className="text-lg font-bold text-white">Total</span>
                    <span className="text-2xl font-bold text-neon-cyan">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full py-3 bg-gradient-neon rounded-lg text-white font-bold hover-lift mb-3"
                >
                  Proceed to Checkout
                </button>

                <Link
                  to="/courses"
                  className="block w-full py-3 text-center border border-neon-cyan/50 text-neon-cyan rounded-lg font-semibold hover:bg-neon-cyan/10 transition-colors"
                >
                  Continue Shopping
                </Link>

                {/* Info */}
                <div className="mt-6 pt-6 border-t border-white/10 text-xs text-gray-500 space-y-2">
                  <p>💳 Stripe integration for secure payments</p>
                  <p>🔒 Your data is encrypted and secure</p>
                  <p>↩️ 30-day money-back guarantee</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
