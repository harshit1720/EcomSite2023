import React from 'react'
import Announcement from '../components/Announcment';
import Categories from '../components/Categories';
import Footer from '../components/Footer';
import { Navbar } from '../components/Navbar';
import Newsletter from '../components/Newsletter';
import Products from '../components/Products';
import { Slider } from '../components/Slider';
import Cards from "../components/Cards"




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
