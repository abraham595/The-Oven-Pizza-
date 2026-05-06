import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function RestaurantWebsite() {
  const pizzas = [
    { id: 1, name: "Arabian Bite", price: 1300, image: "https://source.unsplash.com/600x400/?pizza,arabian" },
    { id: 2, name: "Emperor Pizza", price: 1550, image: "https://source.unsplash.com/600x400/?pizza,cheese" },
    { id: 3, name: "Special Stuff", price: 1550, image: "https://source.unsplash.com/600x400/?pizza,loaded" },
    { id: 4, name: "Crown Crust", price: 1200, image: "https://source.unsplash.com/600x400/?pizza,crust" },
    { id: 5, name: "Chicken Tikka", price: 950, image: "https://source.unsplash.com/600x400/?pizza,chicken" },
    { id: 6, name: "Cheese Lover", price: 800, image: "https://source.unsplash.com/600x400/?pizza,cheese" },
  ];

  const burgers = [
    { id: 7, name: "Zinger Burger", price: 420, image: "https://source.unsplash.com/600x400/?burger,zinger" },
    { id: 8, name: "Tower Burger", price: 700, image: "https://source.unsplash.com/600x400/?burger,stack" },
    { id: 9, name: "Grill Burger", price: 600, image: "https://source.unsplash.com/600x400/?burger,grilled" },
    { id: 10, name: "Emperor Burger", price: 800, image: "https://source.unsplash.com/600x400/?burger,beef" },
  ];

  const items = [...pizzas, ...burgers];

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  }, [cart]);

  return (
    <div className="bg-black text-white min-h-screen overflow-hidden">
      {/* NAVBAR */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-yellow-500/20 sticky top-0 bg-black/80 backdrop-blur z-50">
        <h1 className="text-yellow-400 font-bold text-xl">The Oven Pizza</h1>

        <div className="text-sm text-yellow-300">
          Cart: {cart.length} | Rs {total}
        </div>
      </div>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 via-black to-black" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <h1 className="text-6xl md:text-8xl font-black">
            THE <span className="text-yellow-400">OVEN</span> PIZZA
          </h1>

          <p className="text-gray-300 mt-6 max-w-xl mx-auto">
            Premium taste • Fast delivery • Sahiwal’s favorite food experience
          </p>

          <a
            href="https://wa.me/923250662266"
            className="inline-block mt-8 bg-yellow-400 text-black font-bold px-8 py-4 rounded-2xl"
          >
            Order on WhatsApp
          </a>
        </motion.div>
      </section>

      {/* MENU */}
      <section className="px-6 md:px-16 py-20">
        <h2 className="text-4xl font-bold text-yellow-400 text-center mb-12">
          Menu
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.05 }}
              className="bg-[#111] border border-yellow-500/20 rounded-3xl overflow-hidden"
            >
              <img src={item.image} className="h-48 w-full object-cover" />

              <div className="p-5">
                <h3 className="text-xl font-bold text-yellow-300">
                  {item.name}
                </h3>
                <p className="text-gray-300 mt-2">Rs {item.price}</p>

                <button
                  onClick={() => addToCart(item)}
                  className="mt-4 w-full bg-yellow-400 text-black font-bold py-2 rounded-xl"
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CART */}
      <section className="px-6 md:px-16 py-20 bg-[#0d0d0d]">
        <h2 className="text-4xl font-bold text-yellow-400 mb-10 text-center">
          Your Cart
        </h2>

        <div className="max-w-2xl mx-auto space-y-4">
          <AnimatePresence>
            {cart.length === 0 && (
              <p className="text-center text-gray-400">Cart is empty</p>
            )}

            {cart.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex justify-between items-center bg-black border border-yellow-500/20 p-4 rounded-2xl"
              >
                <div>
                  <p className="font-bold text-yellow-300">{item.name}</p>
                  <p className="text-gray-400">Rs {item.price}</p>
                </div>

                <button
                  onClick={() => removeFromCart(index)}
                  className="text-red-400"
                >
                  Remove
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          {cart.length > 0 && (
            <div className="text-center mt-8">
              <p className="text-xl font-bold text-yellow-300">
                Total: Rs {total}
              </p>

              <a
                href={`https://wa.me/923250662266?text=Order:%20${cart
                  .map((c) => c.name)
                  .join(", ")}%20Total:%20Rs%20${total}`}
                className="inline-block mt-4 bg-yellow-400 text-black font-bold px-8 py-3 rounded-2xl"
              >
                Checkout on WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
