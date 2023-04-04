import React from 'react'
import Announcement from '../components/Announcment';
import Categories from '../components/Categories';
import Footer from '../components/Footer';
<<<<<<< HEAD:client/src/pages/Homepage.jsx
import  Navbar  from '../components/Navbar';
import Newsletter from '../components/Newsletter';
import Products from '../components/Products';
import { Slider } from '../components/Slider';
import Cards from "../components/Cards"
=======
import { Navbar } from '../components/Navbar';
import Newsletter from '../components/Newsletter';
import Products from '../components/Products';
import { Slider } from '../components/Slider';
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc:src/pages/Homepage.jsx





export const Homepage = () => {
  return (
    <div>
    <Announcement />
    <Navbar />
    <Slider />
    <Categories />
<<<<<<< HEAD:client/src/pages/Homepage.jsx
    <Cards />
=======
    <Products />
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc:src/pages/Homepage.jsx
    <Newsletter />
    <Footer />
    </div>
  )
}

export default Homepage;