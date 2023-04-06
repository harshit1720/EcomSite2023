<<<<<<< HEAD
import React from 'react'
import Announcement from '../components/Announcment';
import Categories from '../components/Categories';
import Footer from '../components/Footer';
import { Navbar } from '../components/Navbar';
import Newsletter from '../components/Newsletter';
import Products from '../components/Products';
import { Slider } from '../components/Slider';
import Cards from "../components/Cards"



=======
import React from "react";
import Announcement from "../components/Announcment";
import Categories from "../components/Categories";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Products from "../components/Products";
import { Slider } from "../components/Slider";
import Cards from "../components/Cards";
>>>>>>> b198bb7167cfc04283e5489649ddabb3b67b7bd1

export const Homepage = () => {
  return (
    <div>
      <Announcement />
      <Navbar />
      <br />
      <Slider />
      <Categories />
      <Cards />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Homepage;
