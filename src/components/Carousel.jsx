import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    id: 1,
    title: "100% Organic Products",
    description: "Fresh vegetables, fruits, and grains grown without chemicals.",
    img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
  },
  {
    id: 2,
    title: "Direct From Farmers",
    description: "Support farmers by buying products directly and fairly.",
    img: "https://images.unsplash.com/photo-1602526216035-7a5f11239d32",
  },
  {
    id: 3,
    title: "Farmer's Own Price",
    description: "Farmers set their own price without middlemen.",
    img: "https://images.unsplash.com/photo-1542831371-d531d36971e6",
  },
  {
    id: 4,
    title: "Wholesale Proposals",
    description: "Wholesalers can send proposals directly to farmers.",
    img: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38",
  },
  {
    id: 5,
    title: "Best Quality Guaranteed",
    description: "Verified farmers delivering handpicked natural products.",
    img: "https://images.unsplash.com/photo-1469531395961-68c3bd2e9721",
  },
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-96 overflow-hidden mt-16">
      {/* Slides */}
      <div
        className="flex transition-transform duration-700 h-full"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="min-w-full h-full flex items-center justify-center relative"
          >
            <img
              src={slide.img}
              className="w-full h-full object-cover brightness-75"
              alt={slide.title}
            />

            {/* Text Content */}
            <div className="absolute text-center text-white px-6 max-w-2xl">
              <h2 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-xl">
                {slide.title}
              </h2>
              <p className="text-xl md:text-2xl mb-6 drop-shadow-xl">
                {slide.description}
              </p>

              {/* 🔥 SHOP NOW Button */}
              <Link
                to="/products"
                className="inline-block bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-semibold rounded-full shadow-lg transition transform hover:scale-105"
              >
                Shop Now
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Prev Button */}
      <button
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full"
        onClick={() =>
          setCurrent(current === 0 ? slides.length - 1 : current - 1)
        }
      >
        ‹
      </button>

      {/* Next Button */}
      <button
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full"
        onClick={() =>
          setCurrent(current === slides.length - 1 ? 0 : current + 1)
        }
      >
        ›
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 w-full flex justify-center gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-white" : "bg-white/40"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
