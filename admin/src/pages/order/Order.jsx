import "./order.css";
import React from "react";

import Sidebar from "../../components/sidebar/Sidebar";
import {useSelector} from "react-redux"
import { OrderMain } from "../ordermain/OrderMain";
export default function Order() {
  
  const orderList = useSelector((state) => state.orderList)
  const {loading,error,orders} = orderList;


  return (
    <>
      <Sidebar />
      <div className="order">
      <h1 className="orderTitle">Order Details</h1>
      {
        loading ? (loading) : error ? (error) : (
            <OrderMain orders = {orders}/>
        )
      }
     
      </div>
    </>
    
  );
}