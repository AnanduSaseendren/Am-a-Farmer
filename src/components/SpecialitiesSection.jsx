import React from "react";

function SpecialitiesSection() {
  const items = [
    {
      title: "100% Organic",
      desc: "Fresh organic products directly from farmers."
    },
    {
      title: "Farmer Pricing",
      desc: "Farmers can sell at their own price without middlemen."
    },
    {
      title: "Wholesale Deals",
      desc: "Wholesale buyers can send proposals to farmers."
    },
    {
      title: "Fast Delivery",
      desc: "Quick delivery for all farm products."
    }
  ];

  return (
    <div className="w-full py-5 bg-gray-50">
      <h2 className="text-center text-3xl font-bold mb-8">
        Why Choose Us?
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-4">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition-all duration-300 border"
          >
            <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SpecialitiesSection;
