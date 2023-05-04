import { useState } from "react";
import "./newProduct.css";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import React from "react";
import { PRODUCT_CREATE_RESET } from "../../Redux/Constants/ProductConstants";
import { createProduct } from "../../Redux/Actions/ProductActions";
import Sidebar from "../../components/sidebar/Sidebar";

export default function NewProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [countInStock, setCountInStock] = useState(0);
  const [showNotification, setShowNotification] = useState(false);

  const dispatch = useDispatch();

  const productCreate = useSelector((state) => state.productCreate);
  const { loading, error, product } = productCreate;

  useEffect(() => {
    if (product) {
      setShowNotification(true);
      dispatch({ type: PRODUCT_CREATE_RESET });
      setName("");
      setDescription("");
      setImage("");
      setCountInStock(0);
      setPrice(0);
    }
  }, [product, dispatch]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(createProduct(name, price, description, image, countInStock));
  };

  return (
    <div className="newProductDiv">

  <Sidebar />
    <div className="newProduct">
      <h1 className="addProductTitle">New Product</h1>
      <form className="addProductForm" onSubmit={submitHandler}>
        {error && error}
        {loading && loading}
        <div className="addProductItem">
          <label>Image</label>
          <input
            type="text"
            placeholder="Enter Image URL"
            id="file"
            value={image}
            required
            onChange={(e) => setImage(e.target.value)}
          />
        </div>
        <div className="addProductItem">
          <label>Name</label>
          <input
            type="text"
            placeholder="Apple Airpods"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="addProductItem">
          <label>Price</label>
          <input
            type="Number"
            placeholder="123"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <div className="addProductItem">
          <label>Description</label>
          <textarea
            type="Number"
            placeholder="123"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="addProductItem">
          <label>countInStock</label>
          <input
            type="Number"
            placeholder="123"
            value={countInStock}
            onChange={(e) => setCountInStock(e.target.value)}
          />
        </div>
        <button type="submit" className="addProductButton">
          Create
        </button>
      </form>
      {showNotification && (
        <div className="notification">
          <p>Product created successfully!</p>
        </div>
      )}
    </div>
    </div>
   
  );
}
