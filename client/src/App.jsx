import React from "react";
<<<<<<< HEAD
import ReactDOM from "react-dom";
import { createBrowserRouter, RouterProvider,  Navigate  } from "react-router-dom";
=======

import { createBrowserRouter, RouterProvider } from "react-router-dom";
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc
import Cart from "./pages/Cart";
import Home from "./pages/Homepage";
import Login from "./pages/Login";
import Product from "./pages/Product";
import ProductList from "./pages/ProductList";
import Register from "./pages/Register";
<<<<<<< HEAD
import Cards from "./components/Cards"


const user = true;
const router = createBrowserRouter([
  {
    path:"/cards",
    element: <Cards />,
  },
  {
=======
import Categories from "./components/Categories";
import About from "./pages/About";
import Contactus from "./pages/Contactus";

const router = createBrowserRouter([
  {
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc
    path: "/",
    element: <Home />,
  },
  {
<<<<<<< HEAD
    path: "/products/:category",
    element: <ProductList />,
  },
  {
    path: "/product/:id",
    element: <Product />,
  },
  {
    path: "/cart",
    element: <Cart />,
  },
  {
    path: "/login",
    
    element:  user ? <Navigate to="/" /> : <Login />,
  },
  {
    path: "/register",
    element: user ? <Navigate to="/" /> : <Register />,
=======
    path: "/cart",
    element: <Cart />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/product/:productId",
    element: <Product />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/products",
    element: <ProductList />,
  },
  {
    path: "/categories",
    element: <Categories />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/contact",
    element: <Contactus />,
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc
  },
]);

const App = () => {
<<<<<<< HEAD
  return(

    <React.StrictMode>
      <RouterProvider router={router} />
  </React.StrictMode>

  )
  
=======
  return (
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc
};

export default App;
