import React from 'react'
import "./ordermain.css"
import moment from "moment"
export const OrderMain = ({orders}) => {
   
    return (
       
          <div className="order">
           {
            orders.map((order) => (
                  <div className="orderContainer">
              <div className="orderInfo">
                <div className="orderInfoTop">
                  <h3>Order ID: {order._id}</h3>
                  <span>Placed on May 1, 2023</span>
                </div>
                <div className="orderInfoBottom">
                  <div className="orderItem">
                    <div className="orderItemDetails">
                      <h3 className="orderItemName">Name</h3>
                      <h4 className="orderItemName">{order.user.name}</h4>
                      <p className="orderItemPrice">{order.user.email}</p>
                    </div>
                    <div className="orderItemQuantity">
                      <span>Qty: 1</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="orderSummary">
                <h3>Order Summary</h3>
                {
                    order.isPaid?(
                         <div className="orderSummaryItemPaid">
                  <span>Paid At: </span>
                  <span>{moment(order.padtAt).format("MMM DD YY")}</span>
                </div>
                    ):(
                        <div className="orderSummaryItemnotPaid">
                  <span>Not Paid </span>
                
                </div>
                    )
                }
               {
                order.isDelivered?(
                         <div className="orderSummaryItemDeliver">
                  <span>Delivered</span>
                </div>
                    ):(
                        <div className="orderSummaryItemnotDeliver">
                  <span>Not Delivered</span>
                
                </div>
                    )
               }
                <div className="orderSummaryItem">
                  <span>Shipping</span>
                  <span>$5.00</span>
                </div>
                <div className="orderSummaryItem">
                <span>Date: </span>
                  <span>{moment(order.createAt).format("MMM Do YY")}</span>
                </div>
                <div className="orderSummaryItem orderSummaryTotal">
                  <span>Total</span>
                  <span>₹ {order.totalPrice}</span>
                </div>
                <button className="orderSummaryButton">Print Invoice</button>
              </div>
            </div>
            ))
           }
            
          
          </div>
       
        
      );
    }