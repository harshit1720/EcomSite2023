import React from "react";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import styled from "styled-components";
import Slider from "../components/Slider";
import Card from "../components/Card";
import Products from "../components/Products";
import NewArrivals from "../components/NewArrivals";
import Serives from "../components/Serives";
import Newsletter from "../components/Newsletter";
import { Link } from "react-router-dom";
import Cards from "../components/Cards";

const Container = styled.div`
  background-image: linear-gradient(120deg, #fdfbfb 0%, #ebedee 100%);
`;
const ProductDiv = styled.div`
  margin-top: 30px;
  width: 100%;
  heigth: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const P = styled.p`
  font-size: 2rem;
  font-weight: bold;
  margin-left: 30px;
`;
const P2 = styled.p`
  font-size: 1rem;
  font-weight: bold;
  color: #42c2ff;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const CardDiv = styled.div`
  width: 100%;
  border: 1px solid red;
`;

const Homepage = () => {
  return (
    <Container>
      <Navbar />
      <Slider />
      <Serives />
      <ProductDiv>
        <P>Top Products</P>
        <Link to="/products">
          <P2>
            View All<ArrowForwardIcon></ArrowForwardIcon>
          </P2>
        </Link>
      </ProductDiv>
      <Products />
      <NewArrivals /> 
     
      <CardDiv>
       <P>Best Products</P>
      <Link to="/products">
        <P2>
          View All<ArrowForwardIcon></ArrowForwardIcon>
        </P2>
      </Link>
        <Cards />
      </CardDiv>
      <Newsletter />
      <Footer />
    </Container>
  );
};

export default Homepage;
