import React from "react";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Cart from "./pages/Cart";
import Home from "./pages/Homepage";
import Login from "./pages/Login";
import Product from "./pages/Product";
import ProductList from "./pages/ProductList";
import Register from "./pages/Register";
<<<<<<< HEAD
import AddProduct from "./components/AddProduct"
import Cards from "./components/Cards"

=======
import Cards from "./components/Cards";
import Categories from "./components/Categories";
>>>>>>> b198bb7167cfc04283e5489649ddabb3b67b7bd1

const router = createBrowserRouter([
  {
    path: "/cards",
    element: <Cards />,
  },
  {
    path:"/addproduct",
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
