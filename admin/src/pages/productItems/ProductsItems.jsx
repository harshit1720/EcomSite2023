import React, { useEffect, useState } from "react";
import "./productsitems.css";
import { useDispatch, useSelector } from "react-redux";
import { deleteProduct, listProducts } from "../../Redux/Actions/ProductActions";
import { Pagination } from "@material-ui/lab";
import Sidebar from "../../components/sidebar/Sidebar";
import VisibilityIcon from '@material-ui/icons/Visibility';
import EditIcon from '@material-ui/icons/Edit';
import DeleteIcon from '@material-ui/icons/Delete';
import { Link } from "react-router-dom";



const ProductsItems = ({ products }) => {

  //delete product
  const dispatch = useDispatch()
  const deleteHandler = (id) =>{
    if(window.confirm("Are you sure??")){
      dispatch(deleteProduct(id));
    }
  }



  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(6);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const totalPages = Math.ceil(products.length / productsPerPage);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <div className="productDiv">
      <Sidebar />
      <div className="productItems">
        {currentProducts.map((product) => (
          <div key={product._id} className="productContainer">
            
            <div className="productInfo">
            <div className="orderItem">
              <div className="productImgDiv">
                <img
                  className="product-image"
                  src={product.image}
                  alt={product.name}
                />
              </div>
            </div>
              <div className="orderInfoTop">
                <h3>{product.name}</h3>
              </div>
            </div>
            <div className="productSummary">
              <div className="productSumdiv">
                <span>CountStock: </span>
                <span>{product.countInStock}</span>
              </div>

              <div className="productSumdiv">
                <span>Price: </span>
                <span>₹ {product.price}</span>
              </div>
            </div>
            <div className="buttons"> 
            <VisibilityIcon style={{  cursor: 'pointer' }}></VisibilityIcon>
            <Link to={`/product/${product._id}`}>

            <EditIcon style={{ color: 'green' , cursor: 'pointer' }}></EditIcon>
            </Link>
            <DeleteIcon onClick={() => deleteHandler(product._id)} style={{ color: 'red' , cursor: 'pointer' }} />
            </div>
          </div>
        ))}

        {totalPages > 1 && (
          <div className="productPage">
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsItems;
