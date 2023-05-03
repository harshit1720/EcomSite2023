import React from "react";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import styled from "styled-components";
import Slider from "../components/Slider";
// import Card from "../components/Card";
import Products from "../components/Products";
import NewArrivals from "../components/NewArrivals";
import Serives from "../components/Serives";
import Newsletter from "../components/Newsletter";
import { Link } from "react-router-dom";
import Cards from "../components/Cards";
import Category from "../components/Categories";

const Container = styled.div`
  background-image: linear-gradient(120deg, #fdfbfb 0%, #ebedee 100%);
`;
const ProductDiv = styled.div`
  margin-top: 50px;
  width: 100%;
  height: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const P = styled.p`
  font-size: 24px;
  font-weight: 700;
  margin-left: 50px;
  font-family: sans-serif;
  text-align: left;
`;
const P2 = styled.p`
  font-size: 18px;
  font-weight: 700;
  font-family: sans-serif;
  color: black;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 50px;
  &:hover {
    color: #08a3f4;
  }
`;

// const CardDiv = styled.div`
//   margin-top: 30px;
//   width: 100%;
// `;

const Homepage = () => {
  return (
    <Container>
      <Navbar />
      <Slider />
      <Serives />
      <Category />
      <ProductDiv>
        <P>
          <span style={{ color: "#08a3f4", fontFamily: "sans-serif" }}>
            Top{" "}
          </span>
          Products
        </P>
        <Link to="/products" style={{ textDecoration: "none" }}>
          <P2>
            View All<ArrowForwardIcon></ArrowForwardIcon>
          </P2>
        </Link>
      </ProductDiv>
      <Products />
      <NewArrivals />

      <ProductDiv>
        <P>
          <span style={{ color: "#08a3f4", fontFamily: "sans-serif" }}>
            Best{" "}
          </span>
          Products
        </P>
        <Link to="/products" style={{ textDecoration: "none" }}>
          <P2>
            View All<ArrowForwardIcon></ArrowForwardIcon>
          </P2>
        </Link>
      </ProductDiv>
      <Cards />
      <Newsletter />
      <Footer />
    </Container>
  );
};

export default Homepage;
