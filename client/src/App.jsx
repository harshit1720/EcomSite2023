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
import Contact from "./pages/Contact";
import About from "./pages/About";

>>>>>>> 14c21224cf71405912887e6a22fa474d0439d114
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
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/about",
    element: <About />,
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
