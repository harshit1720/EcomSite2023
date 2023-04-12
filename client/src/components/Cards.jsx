import styled from "styled-components";

import Card from "./Card";
import { useEffect, useState } from "react";
import { publicRequest } from "../axios.js";
import { Link } from "react-router-dom";

const Container = styled.div`
  padding: 20px;
  display: flex;
  flex-wrap: wrap;

  outline: none;
  position: relative;
  overflow: hidden;
  margin: 20px;
`;
const Title = styled.h2`
  text-align: center;
  margin-top: 20px;
  color: black;
`;

const Cards = () => {
  const [products, setProducts] = useState("");
  useEffect(() => {
    const fetchdata = async () => {
      const data = await publicRequest.get("/products/get");
      setProducts(data);
    };
    fetchdata();
  }, []);

  return (
    <>
      <Title>Products</Title>
      <Container>
        <Container>
          {products &&
            products?.data.map((product) => (
              <Link
                to={`/product/${product._id}`}
                style={{
                  textDecoration: "none",
                  outline: "none",
                  color: "black",
                }}
              >
                <Card
                  id={product._id}
                  title={product.title}
                  imgURL={product.imgURL}
                  price={`Rs ${product.price}`}
                />
              </Link>
            ))}
        </Container>
      </Container>
    </>
  );
};

export default Cards;
