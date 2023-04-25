import React from "react";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

import { Slider } from "../components/Slider";
import Card from "../components/Card";

const Homepage = () => {
  return (
    <div>
      <Navbar />
      <Slider />
      <Card />
      <Footer />
    </div>
  );
};

export default Homepage;
