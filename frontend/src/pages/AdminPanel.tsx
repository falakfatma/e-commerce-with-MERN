import React from "react";
import Products from "./Products";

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

export default function AdminPanel() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Header */}
      <header className="flex items-center justify-between px-10 py-4 border-b">
        <h1 className="text-lg font-medium">Admin Panel.</h1>
        <nav className="space-x-6 text-sm text-gray-600">
          <a href="#" className="hover:text-black">Home</a>
          <a href="#" className="hover:text-black">Products</a>
          <a href="#" className="hover:text-black">Cart</a>
          <a href="#" className="hover:text-black">My account</a>
        </nav>
      </header>
      <Products />
    </div>
  );
}
