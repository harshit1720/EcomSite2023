import React from "react";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Cart from "./pages/Cart";
import Home from "./pages/Homepage";
import Login from "./pages/Login";
import Product from "./pages/Product";
import ProductList from "./pages/ProductList";
import Register from "./pages/Register";
<<<<<<< HEAD
import AddProduct from "./components/AddProduct";
import Cards from "./components/Cards";
import Categories from "./components/Categories";
=======
import AddProduct from "./components/AddProduct"
import Cards from "./components/Cards"

>>>>>>> c88a016612c44d89aa4aa344e56c7d3b3ae9011a

const router = createBrowserRouter([
  {
    path: "/cards",
    element: <Cards />,
  },
  {
    path: "/addproduct",
    element: <AddProduct />,
  },
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/products",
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

    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "categories",
    element: <Categories />,
  },
]);

const App = () => {
  return (
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );
};

export default App;
