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
import AddProduct from "./components/AddProduct";
import Cards from "./components/Cards";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Testing from "./components/testing";
import { Success } from "./pages/Success";
import { useSelector } from "react-redux";

const LoginOrLink = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.currentUser);

  return user ? navigate("/") : <Login />;
};

const RegisterOrLink = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.currentUser);

  return user ? navigate("/") : <Register />;
};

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
    path: "/testing",
    element: <Testing />,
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

    element: <LoginOrLink />,
  },
  {
    path: "/register",
    element: <RegisterOrLink />,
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
]);

const App = () => {
  return (
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );
};

export default App;
