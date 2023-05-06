import "./featuredInfo.css";

import {useSelector} from "react-redux"


export default function FeaturedInfo() {

  
  const orderList = useSelector((state) => state.orderList)
  const {orders = []} = orderList;

  
  const totalOrders = orders.length;
  console.log(totalOrders)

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
