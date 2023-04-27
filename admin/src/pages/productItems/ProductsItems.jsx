import React, { useEffect } from "react";
import "./productsitems.css";
import { useDispatch, useSelector } from "react-redux";
import { listProducts } from "../../Redux/Actions/ProductActions";
export const ProductsItems = (props) => {
  
    const {product} = props

  return (
    <>
      <div className="overall-user">
        
            <div className="user">
              <p >{product.name}</p>
            <p>{product.price}</p>
            </div>
          </div>
        
    </>
  );
};

export default ProductsItems;
