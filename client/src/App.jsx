import React from "react";
import Categories from "./components/Categories";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Cart from "./pages/Cart";
import Home from "./pages/Homepage";
import Login from "./pages/Login";
import Product from "./pages/Product";
import ProductList from "./pages/ProductList";
import Register from "./pages/Register";
import AddProduct from "./components/AddProduct";
import Cards from "./components/Cards";
<<<<<<< HEAD


=======
>>>>>>> dcdd7d60c87a19967e98a8b0640675757a0734a2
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
    path: "/categories",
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
