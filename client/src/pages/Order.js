import styled from "styled-components";
import Navbar from "./../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { getOrderDetails, payOrder } from "../redux/Actions/OrderActions";
import moment from "moment";
import { PayPalButton } from "react-paypal-button-v2";
import { useState } from "react";
import { ORDER_PAY_RESET } from "../redux/Constants/OrderConstants.js";
import axios from "axios";
const Container = styled.div``;

const OrderDetails = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const CustomerSection = styled.div``;

const OrderBox = styled.div``;

const OrderInfo = styled.div``;

const DeliverTo = styled.div``;

const OrderProductRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  margin-top: 30px;
`;

const Quantity = styled.div``;

const Total = styled.div``;

const Button = styled.button`
  background-color: #4caf50;
  color: white;
  padding: 12px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1.2rem;
  margin-top: 1rem;
`;

const TableBox = styled.div`
  width: 30%;
  margin-top: 30px;
`;

const Table = styled.table`
  border-collapse: collapse;
  margin: 0 auto;
  width: 100%;

  td {
    border: 1px solid #ddd;
    padding: 8px;
    text-align: left;
    vertical-align: middle;
  }

  th {
    background-color: #4caf50;
    border: 1px solid #ddd;
    color: white;
    padding: 8px;
    text-align: left;
    vertical-align: middle;
  }

  tbody tr:nth-child(even) {
    background-color: #f2f2f2;
  }

  tbody tr:hover {
    background-color: #ddd;
  }
`;

const PaidInfo = styled.div`
  width: 200px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #42c2ff;
  color: white;
`;
const DeliverInfo = styled.div`
  width: 200px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #eb5353;
  color: white;
`;

export const Order = () => {
  const [sdkReady, setSdkReady] = useState(false);
  const location = useLocation();
  const id = location.pathname.split("/")[2];
  const dispatch = useDispatch();

  const orderDetails = useSelector((state) => state.orderDetails);
  const { order, loading, error } = orderDetails;

  const orderPay = useSelector((state) => state.orderPay);
  const { loading: loadingPay, success: successPay } = orderPay;

  if (!loading) {
    const addDecimals = (num) => {
      return Math.round((num * 100) / 100).toFixed(2);
    };

    order.itemsPrice = addDecimals(
      order.orderItems.reduce((acc, item) => acc + item.price * item.qty, 0)
    );
  }

  useEffect(() => {
    const addPayPalScript = async () => {
      const { data: clientId } = await axios.get("/api/config/paypal");
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.src = `https://www.paypal.com/sdk/js?client-id=${clientId}`;
      script.async = true;
      script.onload = () => {
        setSdkReady(true);
      };
      document.body.appendChild(script);
    };
    if (!order || successPay) {
      dispatch({ type: ORDER_PAY_RESET });
      dispatch(getOrderDetails(id));
    } else if (!order.isPaid) {
      if (!window.paypal) {
        addPayPalScript();
      }
    } else {
      setSdkReady(true);
    }
  }, [dispatch, id, successPay, order]);

  const successPaymentHandler = (paymentResult) => {
    console.log(paymentResult);
    dispatch(payOrder(id, paymentResult));
  };
  return (
    <>
      <Navbar />
      <Container>
        {loading ? (
          loading
        ) : error ? (
          error
        ) : (
          <>
            <OrderDetails>
              <CustomerSection>
                <OrderBox>
                  <i className="fas fa-user"></i>
                </OrderBox>
                <h5>
                  <strong>CUSTOMER</strong>
                </h5>
                <p>{order.user.name}</p>
                <p>
                  <a href={`mailto:${order.user.email}`}>{order.user.email}</a>
                </p>
              </CustomerSection>
              <OrderBox>
                <i className="fas fa-truck-moving"></i>
              </OrderBox>
              <OrderInfo>
                <h5>
                  <strong>ORDER info</strong>
                </h5>
                <p>Shipping: {order.shippingAddress.country}</p>
                <p>Pay MEthod: {order.paymentMethod}</p>
                {order.isPaid ? (
                  <PaidInfo>
                    <p>Paid on {moment(order.paidAt).calendar()}</p>
                  </PaidInfo>
                ) : (
                  <DeliverInfo>
                    <p>Not paid</p>
                  </DeliverInfo>
                )}
              </OrderInfo>
              <OrderBox>
                <i className="fas fa-map-marker-alt"></i>
              </OrderBox>
              <DeliverTo>
                <h5>
                  <strong>Deliver to</strong>
                </h5>
                <p>
                  Address: {order.shippingAddress.city},{" "}
                  {order.shippingAddress.address},{" "}
                  {order.shippingAddress.postalCode}
                </p>
                <DeliverInfo>
                  <p>
                    {order.isDelivered ? (
                      <PaidInfo>
                        <p>
                          Delivered on {moment(order.deliveredAt).calendar()}
                        </p>
                      </PaidInfo>
                    ) : (
                      <DeliverInfo>
                        <p>Not Delivered</p>
                      </DeliverInfo>
                    )}
                  </p>
                </DeliverInfo>
              </DeliverTo>
            </OrderDetails>
            {order.orderItems.length === 0 ? (
              <p>Your Cart is Empty</p>
            ) : (
              <>
                {order.orderItems.map((item, index) => (
                  <OrderProductRow key={index}>
                    <div>
                      <img
                        style={{ width: "90px", height: "90px" }}
                        src={item.image}
                        alt={item.name}
                      ></img>
                    </div>
                    <div>
                      <Link to={`/products/${item.product}`}>
                        <h6>{item.name}</h6>
                      </Link>
                    </div>
                    <Quantity>
                      <h4>quntity</h4>
                      <h6>{item.qty}</h6>
                    </Quantity>
                    <Total>
                      <h4>SuBTOTAL</h4>
                      <h6> ₹ {item.qty * item.price}</h6>
                    </Total>
                  </OrderProductRow>
                ))}
                <TableBox>
                  <Table>
                    <tbody>
                      <tr>
                        <th>PRODUCT</th>
                        <td>₹ {order.itemsPrice}</td>
                      </tr>
                      <tr>
                        <th>Shipping</th>
                        <td>₹ {order.shippingPrice}</td>
                      </tr>
                      <tr>
                        <th>Tax</th>
                        <td>₹ {order.taxPrice}</td>
                      </tr>
                      <tr>
                        <th>Total</th>
                        <td>₹ {order.totalPrice}</td>
                      </tr>
                    </tbody>
                  </Table>
                </TableBox>
                {!order.isPaid && (
                  <div>
                    {loadingPay}
                    {!sdkReady ? (
                      loading
                    ) : (
                      <PayPalButton
                        amount={order.totalPrice}
                        onSuccess={successPaymentHandler}
                      />
                    )}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </Container>
    </>
  );
};
