import { Link } from "react-router-dom";
import "./product.css";
import Chart from "../../components/chart/Chart";
import { productData } from "../../dummyData";
import { Publish } from "@material-ui/icons";
import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";

export default function Product() {
  return (
    <div className="updateProductDiv">
      <Sidebar />

      <div className="product">
        <div className="productTitleContainer">
          <h1 className="productTitle">Update Product</h1>
        </div>

        <div className="productBottom">
          <form className="productForm">
            <div className="productFormLeft">
              <label>Product Name</label>
              <input type="text" placeholder="Apple AirPod" />
              <label>Price</label>
              <input type="number" placeholder="0" />
              <label>Count InStock</label>
              <input type="number" placeholder="0" />
              <label>Description</label>
              <input type="text" placeholder="0" />
              <label>Image</label>
              <input type="text" placeholder="image URL" />
              
            </div>
            <div className="productFormRight">
              <button className="productButton">Update</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
