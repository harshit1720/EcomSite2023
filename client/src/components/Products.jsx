import styled from "styled-components";
import Product from "./Product";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { listProduct } from "../Redux/Actions/ProductActions";
import axios from "axios"
const Container = styled.div`
  border: 1px solid red;
  padding: 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
`;

const Products = () => {
 

  const dispatch = useDispatch();

  const productList = useSelector((state) => state.productList);
  console.log(productList)
const { loading, error, products } = productList;



  
useEffect(() => {
    dispatch(listProduct());
  }, [dispatch]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }


  return (
    <Container>
     {Array.isArray(products) && products.map((item) => (
        <Product item={item} key={item._id} />
      ))}
    </Container>
  );
};

export default Products;
