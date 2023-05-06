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
import LocalOfferOutlinedIcon from "@material-ui/icons/LocalOfferOutlined";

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
  h4 {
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
  width: 100%;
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
  h4 {
    margin-right: 10px;
  }
`;

const Total = styled.div`
  text-align: center;
  margin-bottom: 10px;
  display: flex;
  h4 {
    margin-right: 10px;
  }
`;

const Tip = styled.div`
  margin-top: 20px;
  h7 {
    font-size: 0.8rem;
    margin-bottom: 20px;
    margin-top: 20px;
  }
`;
const TipSection = styled.div`
  display: flex;
  align-items: center;
  margin-top: 20px;
  margin-bottom: 20px;
  p {
    margin-left: 10px;
  }
`;
const TipPrice = styled.div`
  margin-bottom: 30px;
`;
const TipButton = styled.button`
  border: none;
  padding: 10px;
  margin-right: 20px;
  border: 1px solid black;
  border-radius: 40%;
  background: none;

  &:hover {
    color: white;
    background-color: gray;
    border: none;
  }
`;
const CouponNdTableDiv = styled.div`
  width: 23%;
  display: flex;
  align-items: Left;
  justify-content: center;
  flex-direction: column;

  h7 {
    color: gray;
    font-weight: 600;
    margin-bottom: 15px;
  }
`;
const CouponSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`;
const CouponSec = styled.div`
  display: flex;

  p {
    margin-left: 15px;
    font-weight: 600;
  }
`;
const CouponButton = styled.button`
  border: none;
  border: 3px solid #08a3f4;
  color: #08a3f4;
  background: none;
  width: 80px;
  height: 30px;
  cursor: pointer;
  font-weight: 600;

  &:hover {
    color: white;
    background-color: #08a3f4;
    border: none;
  }
`;

const TableBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  width: 100%;
  margin-top: 30px;
`;

const Table = styled.table`
  border-collapse: collapse;
  text-align: center;
  width: 100%;
  float: right;
  padding-bottom: 20px;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid gray;

  td {
    border: none;
    padding: 8px;
    text-align: right;
    vertical-align: middle;
    font-family: sans-serif;
    font-weight: 200;
  }

  th {
    border: none;
    color: black;
    font-weight: 400;
    padding: 8px;
    text-align: left;
    vertical-align: middle;
    font-family: sans-serif;
  }
`;

const PayPalBut = styled.div`
  margin-top: 10px;
  width: 60%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 0;
`;
const PaidInfo = styled.div`
  padding: 20px;
  width: 150px;
  height: 32px;
  font-size: 16px;
  font-weight: 300;
  padding: 2px;
  display: flex;
  text-align: center;
  align-items: center;
  justify-content: center;
  background-color: #54b435;
  color: white;
  p {
    padding: 10px;
  }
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
  justify-content: center;
  align-items: top;
  margin-bottom: 20px;
`;
const ProductDetail = styled.div`
  margin-right: 90px;
  width: 40%;
  display: flex;
  justify-content: top;
  align-items: top;
  flex-direction: column;
`;
const QuantityNdTotalDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: left;
  flex-direction: column;
`;
const ButtonHome = styled.button`
  border: none;
  width: 80px;
  height: 40px;
  background-color: #08a3f4;
  color: white;
  font-weight: 500;
  font-size: 1rem;
  border-radius: 10px;
  cursor: pointer;
  &:hover{
    color: #08a3f4;
    background:transparent;
    border: 2px solid #08a3f4;
  }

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
                    <h4>Customer: </h4>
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
                      <p>Paid {moment(order.paidAt).calendar()}</p>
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
                            paddingLeft: "10px",
                            paddingRight: "10px",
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
                <CouponNdTableDiv>
                  <h7>Coupons</h7>
                  <CouponSection>
                    <CouponSec>
                      <LocalOfferOutlinedIcon></LocalOfferOutlinedIcon>
                      <p>Apply Coupons</p>
                    </CouponSec>
                    <CouponButton>Apply</CouponButton>
                  </CouponSection>
                  <hr />
                  <Tip>
                    <h7>SUPPORT TRANSFORMATIVE SOCIAL WORK IN INDIA</h7>
                    <TipSection>
                      <input
                        type="checkbox"
                        id="vehicle1"
                        name="vehicle1"
                        value="Bike"
                        style={{ width: "15px", height: "15px" }}
                      />
                      <p>Supoort Us</p>
                    </TipSection>
                    <TipPrice>
                      <TipButton>Rs 10</TipButton>
                      <TipButton>Rs 30</TipButton>
                      <TipButton>Rs 50</TipButton>
                      <TipButton>Rs 70</TipButton>
                    </TipPrice>
                  </Tip>
                  <hr />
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

                    <PayPalBut>
                      {!order.isPaid ? (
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
                      ) : (
                        <div>
                          <Link to="/">
                          <ButtonHome>
                          Home
                          </ButtonHome>
                          </Link>
                        </div>
                      )}
                    </PayPalBut>
                  </TableBox>
                </CouponNdTableDiv>
              </SectionContainer>
            )}
          </>
        )}
      </Container>
      <Footer />
    </>
  );
};
