import React from "react";
import { FaShoppingCart, FaHeart, FaUser } from "react-icons/fa";

function Marketbar() {
  return (
    <nav className="w-full bg-green-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">
        
        {/* Website Name */}
        <h1 className="text-2xl font-bold">FarmerMart</h1>

        {/* Icons Section */}
        <div className="flex items-center space-x-6 text-xl">
          {/* Heart */}
          <button className="hover:text-gray-300 transition">
            <FaHeart />
          </button>

          {/* Cart */}
          <button className="hover:text-gray-300 transition">
            <FaShoppingCart />
          </button>

          {/* Profile */}
          <button className="hover:text-gray-300 transition">
            <FaUser />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Marketbar;
