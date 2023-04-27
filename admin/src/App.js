import "./App.css";
import Home from "./pages/home/Home";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import UserList from "./pages/userList/UserList";
import User from "./pages/user/User";
import NewUser from "./pages/newUser/NewUser";
import ProductList from "./pages/productList/ProductList";
import Product from "./pages/product/Product";
import NewProduct from "./pages/newProduct/NewProduct";
import Login from "./pages/login/Login"
import PrivateRouter from "./PrivateRouter"

function App() {
  return (
    <>

    <Router>
      
      <div className="container">
       
        <Switch>
          <PrivateRouter path="/" component={Home} exact />
          <PrivateRouter path="/users" component={UserList}></PrivateRouter>
          <PrivateRouter path="/user/:userId" component={User}></PrivateRouter>
          <PrivateRouter path="/newUser" component={NewUser}></PrivateRouter>
          <PrivateRouter path="/products" component={ProductList}></PrivateRouter>
          <PrivateRouter path="/product/:productId" component={Product}></PrivateRouter>
          <PrivateRouter path="/newproduct" component={NewProduct}></PrivateRouter>
          <Route path="/login"><Login /></Route>
        </Switch>
      </div>
    </Router>
    </>
  );
}

export default App;
