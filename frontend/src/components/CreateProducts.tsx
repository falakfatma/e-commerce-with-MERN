import React from "react";
import { data } from "react-router";

export default function CreateProduct() {
  const [data, setData] = React.useState({
    name: "",
    description: "",
    price: "",
    bg: "",
    img: "",
    discount: "",
    amountInStock: "",
    platformFee: "",
    shippingCost: "",
  });
  const createdProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle product creation logic here
    try {
      await fetch("http://localhost:5001/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          description: data.description,
          price: Number(data.price),
          bg: data.bg,
          img: data.img,
          discount: data.discount,
          amountInStock: Number(data.amountInStock),
          platformFee: Number(data.platformFee),
          shippingCost: Number(data.shippingCost),
        }),
      });
    }
    catch (err) {
      console.error("Error creating product:", err);
    }
  };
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

      {/* Layout */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-56 px-10 py-8 text-sm text-gray-600">
          <div className="space-y-2">
            <p className="cursor-pointer hover:text-black">All Products</p>
            <p className="cursor-pointer text-black">Create New Product</p>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 px-10 py-8">
          <h2 className="text-base font-medium mb-4">Create New Product</h2>
          <hr className="mb-6" />

          <h3 className="text-sm font-medium mb-4">Product Details</h3>

          {/* Form */}
          <form className="space-y-6 max-w-md" onSubmit={createdProduct}>
            {/* Image Upload */}
            <div className="flex items-center gap-4">
              <label className="text-sm">Product Image</label>
              <label className="px-4 py-1.5 text-sm text-white bg-blue-500 rounded cursor-pointer hover:bg-blue-600">
                Select File
                <input type="file" className="hidden" />
              </label>
            </div>

            {/* Product Name */}
            <input
              type="text"
              placeholder="Product Name"
              name="name"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-gray-100 rounded outline-none focus:ring-1 focus:ring-gray-300"
            />
            <input
              type="text"
              placeholder="Product Description"
              name="description"
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-gray-100 rounded outline-none focus:ring-1 focus:ring-gray-300"
            />

            {/* Prices */}
            <div className="flex gap-4">
              <input
                type="number"
                placeholder="Product Price"
                name="price"
                value={data.price}
                className="w-1/2 px-3 py-2 text-sm bg-gray-100 rounded outline-none focus:ring-1 focus:ring-gray-300"
              />
              <input
                type="number"
                placeholder="Discount Price"
                name="discount"
                value={data.discount}
                className="w-1/2 px-3 py-2 text-sm bg-gray-100 rounded outline-none focus:ring-1 focus:ring-gray-300"
              />
            </div>
            <div className="flex gap-4">
              <input
                type="number"
                placeholder="Background Color"
                name="bg"
                value={data.bg}
                onChange={(e) => setData({ ...data, bg: e.target.value })}
                className="w-1/2 px-3 py-2 text-sm bg-gray-100 rounded outline-none focus:ring-1 focus:ring-gray-300"
              />
              <input
                type="number"
                placeholder="Stock Amount"
                name="amountInStock"
                value={data.amountInStock}
                onChange={(e) => setData({ ...data, amountInStock: e.target.value })}
                className="w-1/2 px-3 py-2 text-sm bg-gray-100 rounded outline-none focus:ring-1 focus:ring-gray-300"
              />
              <input
                type="number"
                placeholder="Platform Fee"
                name="platformFee"
                onChange={(e) => setData({ ...data, platformFee: e.target.value })}
                className="w-1/2 px-3 py-2 text-sm bg-gray-100 rounded outline-none focus:ring-1 focus:ring-gray-300"
              />
              <input
                type="number"
                placeholder="Shipping Cost" 
                name="shippingCost"
                onChange={(e) => setData({ ...data, shippingCost: e.target.value })}
                className="w-1/2 px-3 py-2 text-sm bg-gray-100 rounded outline-none focus:ring-1 focus:ring-gray-300"
              />
            <button type="submit" className="fixed bottom-10 right-10 px-6 py-3 bg-blue-500 text-white rounded shadow-lg hover:bg-blue-600">Create Product</button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
