import React from "react";
import Categories from "./components/Categories";
import {
  createBrowserRouter,
  Link,
  RouterProvider,
  useNavigate,
} from "react-router-dom";
import Cart from "./pages/Cart";

import Home from "./pages/Homepage";
import Login from "./pages/Login";
import Product from "./pages/Product";
import ProductList from "./pages/ProductList";
import Register from "./pages/Register";
import Cards from "./components/Cards";
import Contact from "./pages/Contact";
import About from "./pages/About";
import { Success } from "./pages/Success";
import Shipping from "./components/Shipping";
import { Payment } from "./components/Payment";
import { PlaceOrder } from "./components/PlaceOrder";
import { Order } from "./pages/Order";
import Profile from "./pages/Profile";

const router = createBrowserRouter([
  {
    path: "/cards",
    element: <Cards />,
  },
  {
    path: "/success",
    element: <Success />,
  },
  {
    path: "/",
    element: <Home />,
  },
  {
    exact: true,
    path: "/products",
    element: <ProductList />,
  },
  { exact: true, 
    path: "/product/:id", 
    element: <Product /> },
  {
    path: "/cart/:id?",
    element: <Cart />,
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
    element: <Contact />,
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
    path: "/shipping",
    element: <Shipping />,
  },
  {
    path: "/payment",
    element: <Payment />,
  },
  {
    path: "/placeorder",
    element: <PlaceOrder />,
  },
  {
    path: "/order/:id",
    element: <Order />,
  },
  {
    path: "/profile",
    element: <Profile />,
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
