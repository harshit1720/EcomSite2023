import styled from "styled-components";
import Product from "./Product";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { listProduct } from "../redux/Actions/ProductActions";
import axios from "axios";
import Card from "./Card";
const Container = styled.div`
  padding: 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;
const ProductDiv = styled.div`
   display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  flex-direction: row;
`;

const Cards = () => {
  const dispatch = useDispatch();

  const productList = useSelector((state) => state.productList);
  console.log(productList);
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
    
    <ProductDiv>
      {Array.isArray(products) &&

        products.sort(() => Math.random() - 0.5) // Shuffle the array randomly
  .slice(0, 5) // Get the first 4 items of the shuffled array
  .map((item) => <Card item={item} key={item._id} />)}
    </ProductDiv>
    </Container>
  );
};

export default Cards;
