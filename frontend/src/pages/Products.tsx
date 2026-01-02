import React from "react";

const products = [
  {
    name: "Clinge Bag",
    price: "₹ 1200",
    bg: "bg-[#f3d7c9]",
    img: "https://images.unsplash.com/photo-1593032465171-b9a9c2b9c45c",
  },
  {
    name: "Backpack",
    price: "₹ 1100",
    bg: "bg-[#dceaf1]",
    img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
  },
  {
    name: "Multipurpose",
    price: "₹ 100",
    bg: "bg-[#e7d9c4]",
    img: "https://images.unsplash.com/photo-1585386959984-a41552231693",
  },
  {
    name: "Pink Attack",
    price: "₹ 1400",
    discount: "-25%",
    bg: "bg-[#f1c9c9]",
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
  },
];

export default function Products() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Content */}
      <main className="px-10 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-medium">All Products</h2>
          <div className="space-x-6 text-sm">
            <button className="text-gray-600 hover:text-black">
             <a href="product/001"> Create New Product</a>
            </button>
            <button className="text-red-500 hover:underline">
              Delete All
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <div
              key={i}
              className={`rounded ${p.bg} overflow-hidden`}
            >
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-3">
                <h3 className="text-sm mb-1">{p.name}</h3>
                <div className="text-sm">
                  {p.price}
                  {p.discount && (
                    <span className="ml-2 text-xs text-gray-500">
                      {p.discount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
