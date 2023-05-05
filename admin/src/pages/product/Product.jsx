import { Link, useLocation } from "react-router-dom";
import "./product.css";
import Chart from "../../components/chart/Chart";
import { productData } from "../../dummyData";
import { Publish } from "@material-ui/icons";
import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PRODUCT_UPDATE_RESET } from "../../Redux/Constants/ProductConstants";
import { editProduct, updateProduct } from "../../Redux/Actions/ProductActions";

export default function Product() {
  const location = useLocation();
  const id = location.pathname.split("/")[2];
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [countInStock, setCountInStock] = useState(0);
  const [showNotification, setShowNotification] = useState(false);

  const dispatch = useDispatch();

  const productEdit = useSelector((state) => state.productEdit);
  const { loading, error, product } = productEdit;

  const productUpdate = useSelector((state) => state.productUpdate);
  const {
    loading: loadingUpdate,
    error: errorUpdate,
    success: successUpdate,
  } = productUpdate;

  const totalProductsCount = product.length;
  console.log(totalProductsCount)
  
  useEffect(() => {
    if (successUpdate) {
      dispatch({ type: PRODUCT_UPDATE_RESET });
      setShowNotification(true);
    } else {
      if (!product.name || product._id !== id) {
        dispatch(editProduct(id));
      } else {
        setName(product.name);
        setDescription(product.description);
        setImage(product.image);
        setCountInStock(product.countInStock);
        setPrice(product.price);
      }
    }
  }, [product, dispatch, id, successUpdate]);

  const submitHandler = (e) => {
    window.location.reload()
    dispatch(updateProduct({ _id: id,name, price, description, image, countInStock }));
    setShowNotification(true);
  };

  return (
    <div className="updateProductDiv">
      <Sidebar />

      <div className="product">
        <div className="productTitleContainer">
          <h1 className="productTitle">Update Product</h1>
        </div>

        <div className="productBottom">
          {errorUpdate}
          {loadingUpdate}

          <form className="productForm" onSubmit={submitHandler}>
            <div className="productFormLeft">
              <label>Product Name</label>
              <input
                type="text"
                placeholder="Apple AirPod"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <label>Price</label>
              <input
                type="number"
                placeholder="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
              <label>Count InStock</label>
              <input
                type="number"
                placeholder="0"
                value={countInStock}
                onChange={(e) => setCountInStock(e.target.value)}
              />
              <label>Description</label>
              <input
                type="text"
                placeholder="0"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <label>Image</label>
              <input
                type="text"
                placeholder="image URL"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>
            <div className="productFormRight">
              <button type="submit" className="productButton">
                Update
              </button>
            </div>
          </form>
          {showNotification && <div className="notification">Product updated successfully!</div>}
        </div>
      </div>
    </div>
  );
}
