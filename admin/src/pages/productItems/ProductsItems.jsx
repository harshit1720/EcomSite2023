import React, { useEffect, useState } from "react";
import "./productsitems.css";
import { useDispatch, useSelector } from "react-redux";
import { listProducts } from "../../Redux/Actions/ProductActions";
import { Pagination } from "@material-ui/lab";

const ProductsItems = ({ products }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(5);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(products.length / productsPerPage);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <div className="productItems">
      {currentProducts.map((product) => (
        <div key={product._id} className="productContainer">
          <div className="orderInfo">
            <div className="orderInfoTop">
              <h3>{product.name}</h3>
            </div>
            <div className="orderInfoBottom">
              <div className="orderItem">
                <div className="orderItemDetails">
                  <img className="product-image" src={product.image} alt={product.name} />
                </div>
              </div>
            </div>
          </div>
          <div className="orderSummary">
            <div className="orderSummaryItem">
              <span>CountStock: </span>
              <span>{product.countInStock}</span>
            </div>
            <div className="orderSummaryItem orderSummaryTotal">
              <span>Price</span>
              <span>₹ {product.price}</span>
            </div>
            <button className="orderSummaryButton">Print Invoice</button>
          </div>
        </div>
      ))}

      {totalPages > 1 && (
        <div className="pagination">
          <Pagination count={totalPages} page={currentPage} onChange={handlePageChange} />
        </div>
      )}
    </div>
  );
};

export default ProductsItems;
