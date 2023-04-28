import React from "react";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import styled from "styled-components";
<<<<<<< HEAD
import  Slider  from "../components/Slider";
import Card from "../components/Card";
=======
import { Slider } from "../components/Slider";

>>>>>>> 562fe45268f043e6676300bc23ee6622b1a89021
import Products from "../components/Products";
import NewArrivals from "../components/NewArrivals";
import Serives from "../components/Serives";
import Newsletter from "../components/Newsletter";

const Container = styled.div`
  background-image: linear-gradient(120deg, #fdfbfb 0%, #ebedee 100%);
`;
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
