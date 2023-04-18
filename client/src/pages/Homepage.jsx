import React from "react";

import Categories from "../components/Categories";
import Footer from "../components/Footer";
import LandingPage from "../components/LandingPage";
import Newsletter from "../components/Newsletter";

import Cards from "../components/Cards";

import Serives from "../components/Serives";
import Testing from "../components/testing";

export const Homepage = () => {
  return (
    <div>
      <LandingPage />
      <Serives />
      <Categories />
      <Cards />
      <Testing />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Homepage;
