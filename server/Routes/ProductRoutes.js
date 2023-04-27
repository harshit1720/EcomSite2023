import express from "express";
import asyncHandler from "express-async-handler";
import Product from "../Models/ProductModel.js";
import { protect, admin } from "../Middleware/AuthMiddleware.js";

const productRoute = express.Router();

//GET ALL PRODUCT
productRoute.get(
  "/",
  asyncHandler(async (req, res) => {
    const products = await Product.find({});
    res.json(products);
  })
);

// ADMIN GET ALL PRODUCT WITHOUT SEARCH AND PEGINAITON
productRoute.get(
  "/all",
  protect,
  admin,
  asyncHandler(async (req, res) => {
    const products = await Product.find({}).sort({ _id: -1 });
    res.json(products);
  })
);
//GET SINGLE PRODUCT
productRoute.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(400);
      throw new Error("Product not Found");
    }
  })
);

// DELETE PRODUCT
productRoute.delete(
  "/:id",
  protect,
  admin,
  asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
  await product.remove();
  res.json({ message: "Product deleted" });
  } else {
  res.status (404);
  throw new Error ("Product not Found");
  }
  })
)

// CREATE PRODUCT ADMIN
productRoute.post(
  "/",
  protect,
  admin,
  asyncHandler(async (req, res) => {
    const { name,price,description,image,countInStock} = req.body
    const productExist = await Product.findOne({name})
  if (product) {
  await product.remove();
  res.json({ message: "Product deleted" });
  } else {
  res.status (404);
  throw new Error ("Product not Found");
  }
  })
)
export default productRoute;
