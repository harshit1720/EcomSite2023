import React from "react";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

import { Slider } from "../components/Slider";
import Card from "../components/Card";
import Products from "../components/Products";

const Homepage = () => {
  return (
    <div>
      <Navbar />
      <Slider />
      <Products />
      <Footer />
    </div>
  );
};

export default Homepage;
