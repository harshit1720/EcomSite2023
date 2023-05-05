import "./featuredInfo.css";
import { ArrowDownward, ArrowUpward } from "@material-ui/icons";
import moment from "moment";
import {useSelector} from "react-redux"
import { useState } from "react";


export default function FeaturedInfo() {

  
  const orderList = useSelector((state) => state.orderList)
  const {loading,error,orders = []} = orderList;

  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(10);
  const totalOrders = orders.length;
  console.log(totalOrders)
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = orders && orders.slice(indexOfFirstProduct, indexOfLastProduct);
const totalPages = orders && Math.ceil(orders.length / productsPerPage);

const totalOrdersPrice = orders.reduce((total, order) => total + order.totalPrice, 0);
const formattedTotalPrice = totalOrdersPrice.toLocaleString(); 

  return (
    <div className="featured">
      <div className="featuredItem">
        <span className="featuredTitle">Total Sales</span>
        <div className="featuredMoneyContainer">
          <span className="featuredMoney">Rs {formattedTotalPrice}</span>
        </div>
      </div>
      <div className="featuredItem">
        <span className="featuredTitle">Total Products</span>
        <div className="featuredMoneyContainer">
          <span className="featuredMoney">120</span>
          
        </div>
      </div>
      <div className="featuredItem">
        <span className="featuredTitle">Total Order</span>
        <div className="featuredMoneyContainer">
          <span className="featuredMoney">{totalOrders}</span>
         
        </div>
      </div>
    </div>
  );
}
