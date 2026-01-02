import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    bg: { type: String, required: true },
    img: { type: String, required: true },
    discount: { type: String },
    amountInStock: { type: Number, required: true, default: 0 },
    platformFee: { type: Number, required: true, default: 0 },
    shippingCost: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);
const Product = mongoose.model("Product", productSchema);
export default Product;
