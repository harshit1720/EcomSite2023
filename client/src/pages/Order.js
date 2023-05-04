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
import Footer from "./../components/Footer";

const Container = styled.div`
  margin-top: 50px;
  margin-bottom: 50px;
`;

const OrderDetails = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 50px;
  padding-bottom: 40px;
  width: 100%;
`;

const OrderDetailsBox = styled.div`
  background-color: #d4d4d4;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 90%;
  height: 150px;
  border-radius: 5px;
  h4 {
    font-family: sans-serif;
  }
`;

const CustomerSection = styled.div`
  padding-left: 40px;
  padding-right: 20px;
  text-align: center;
`;
const CustomerName = styled.div`
  display: flex;
  h4{
    margin-right: 10px;
  }
`;

const OrderBox = styled.div`
  margin-left: 20px;
  border-radius: 100%;
  padding: 20px;
  border: 1px solid transparent;
  background-color: #f0f0ff;
`;

const OrderInfo = styled.div`
  padding-left: 40px;
  padding-right: 20px;
`;

const DeliverTo = styled.div`
  padding-left: 40px;
  padding-right: 20px;
`;

const OrderProductRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  border-radius: 5px;
  padding: 10px 0 10px 0;
  margin-bottom: 30px;
  border: 1px solid #d4d4d4;
  width: 60%;
  height: 100px;
  margin-left: 15px;
  h4 {
    font-family: sans-serif;
  }
`;

const ProductName = styled.div`
  text-align: center;
  margin-bottom: 10px;
  
  
`;
const Quantity = styled.div`
  text-align: center;
  margin-bottom: 10px;
  display: flex;
  h4{
    margin-right: 10px
  }
`;

const Total = styled.div`
  text-align: center;
  margin-bottom: 10px;
  display: flex;
  h4{
    margin-right: 10px
  }
`;

const TableBox = styled.div`
  width: 25%;
  margin-top: 30px;
`;

const Table = styled.table`
  border-collapse: collapse;
  text-align: center;
  width: 100%;
  float: right;
  margin-bottom: 1rem;

  td {
    border: 1px solid #ddd;
    padding: 8px;
    text-align: left;
    vertical-align: middle;
    font-family: sans-serif;
  }

  th {
    background-color: #08a3f4;
    border: 1px solid #ddd;
    color: white;
    padding: 8px;
    text-align: left;
    vertical-align: middle;
    font-family: sans-serif;
  }

  tbody tr:nth-child(even) {
    background-color: #f2f2f2;
  }

  tbody tr:hover {
    background-color: #ddd;
  }
`;

const PaidInfo = styled.div`
  width: 150px;
  height: 32px;
  font-size: 16px;
  font-weight: 300;
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #42c2ff;
  color: white;
`;
const DeliverInfo = styled.div`
  width: 150px;
  height: 32px;
  font-size: 16px;
  font-weight: 300;
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #eb5353;
  color: white;
`;
const SectionContainer = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin-bottom: 20px;
  margin-top: 5px;
`;
const ProductDetail = styled.div`
border: thick double #d4d4d4;
padding-top: 30px;
  width: 55%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;
const QuantityNdTotalDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: left;
  flex-direction: column;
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
              <OrderDetailsBox>
                <OrderBox>
                  <i className="fas fa-user"></i>
                </OrderBox>
                <CustomerSection>
                <CustomerName>

                  <h4>Customer:  </h4>
                  <p>{order.user.name}</p>
                </CustomerName>
                  <p>
                    <a href={`mailto:${order.user.email}`}>
                      {order.user.email}
                    </a>
                  </p>
                </CustomerSection>
                <OrderBox>
                  <i className="fas fa-truck-moving"></i>
                </OrderBox>
                <OrderInfo>
                  <h4>Order In</h4>
                  <p>Shipping: {order.shippingAddress.country}</p>
                  <p>Pay Method: {order.paymentMethod}</p>
                  {order.isPaid ? (
                    <PaidInfo>
                      <p>Paid on {moment(order.paidAt).calendar()}</p>
                    </PaidInfo>
                  ) : (
                    <DeliverInfo>
                      <p>Not Paid</p>
                    </DeliverInfo>
                  )}
                </OrderInfo>
                <OrderBox>
                  <i className="fas fa-map-marker-alt"></i>
                </OrderBox>
                <DeliverTo>
                  <h4>Deliver to</h4>
                  <p>
                    Address: {order.shippingAddress.city},
                    {order.shippingAddress.address},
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
              </OrderDetailsBox>
            </OrderDetails>
            {order.orderItems.length === 0 ? (
              <p>Your Cart is Empty</p>
            ) : (
              <SectionContainer>
                <ProductDetail>
                  {order.orderItems.map((item, index) => (
                    <OrderProductRow key={index}>
                      <div>
                        <img
                          style={{
                            width: "100px",
                            height: "100px",
                            padding: "0px",
                          }}
                          src={item.image}
                          alt={item.name}
                        ></img>
                      </div>
                      <QuantityNdTotalDiv>

                      <ProductName>
                        <Link
                          to={`/products/${item.product}`}
                          style={{ color: "black", textDecoration: "none" }}
                        >
                          <h4>{item.name}</h4>
                        </Link>
                      </ProductName>
                      <Quantity>
                        <h4>Quntity: </h4>
                        <h5>{item.qty}</h5>
                      </Quantity>
                      <Total>
                        <h4>Sub Total: </h4>
                        <h5> ₹ {item.qty * item.price}</h5>
                      </Total>
                      </QuantityNdTotalDiv>
                    </OrderProductRow>
                  ))}
                </ProductDetail>
                <TableBox>
                  <Table>
                    <tbody>
                      <tr>
                        <th>Product</th>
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
                </TableBox>
              </SectionContainer>
            )}
          </>
        )}
      </Container>
      <Footer />
    </>
  );
};
