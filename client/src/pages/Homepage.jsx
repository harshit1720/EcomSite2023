import React from "react";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import styled from "styled-components";
import { Slider } from "../components/Slider";
import Card from "../components/Card";
import Products from "../components/Products";
import NewArrivals from "../components/NewArrivals";
import Serives from "../components/Serives"
import Newsletter from "../components/Newsletter";
const Container = styled.div`
background-image: linear-gradient(120deg, #fdfbfb 0%, #ebedee 100%);
`
const Homepage = () => {
  return (
    <Container>

      <Navbar />
      <Slider />
      <Serives />
      <Products />
      <NewArrivals />
      <Newsletter />
      <Footer />
      </Container>
    
  );
};

export default Homepage;
