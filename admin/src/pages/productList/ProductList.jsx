import "./productList.css";
import { DataGrid } from "@material-ui/data-grid";
import { DeleteOutline } from "@material-ui/icons";
import { productRows } from "../../dummyData";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import ProductsItems from "../productItems/ProductsItems";
import { listProducts } from "../../Redux/Actions/ProductActions";
import { useDispatch, useSelector } from "react-redux";

export default function ProductList() {
  const dispatch = useDispatch();

  const productList = useSelector((state) => state.productList);
  const { loading, error, products } = productList;

  useEffect(() => {
    dispatch(listProducts());
  }, [dispatch]);

  return (
    <>
      <Sidebar />
      <div className="product">
      <h1 className="productTitle">Order Details</h1>
      {
        loading ? (loading) : error ? (error) : (
          <ProductsItems products={products} />
        )
      }
     
      </div>
    </>
    
  );
}