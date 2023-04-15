import React from "react";
import Announcement from "../components/Announcment";
import Categories from "../components/Categories";
import Footer from "../components/Footer";
import LandingPage from "../components/LandingPage";
import Newsletter from "../components/Newsletter";

import { Slider } from "../components/Slider";
import Cards from "../components/Cards";
import styled from "styled-components";
import Serives from "../components/Serives";
import Testing from "./../components/Testing";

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
