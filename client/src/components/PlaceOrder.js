import styled from "styled-components";
// import logo from "../images/img_1.webp";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { ORDER_CREATE_RESET } from "../redux/Constants/OrderConstants";
import { createOrder } from "../redux/Actions/OrderActions.js";
import { register } from "../redux/Actions/userActions.js";
import Footer from "./Footer";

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
const OrderBox = styled.div`
  margin-left: 20px;
  border-radius: 100%;
  padding: 20px;
  border: 1px solid transparent;
  background-color: #f0f0ff;
`;

const CustomerSection = styled.div`
  padding-left: 40px;
  padding-right: 20px;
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
  border: 1px solid #d4d4d4;
  width: 60%;
  height: 100px;
  margin-bottom: 50px;
  h4 {
    font-family: sans-serif;
  }
`;

const Quantity = styled.div`
  display: flex;
  margin-bottom: 10px;
  text-align: center;
  h4 {
    margin-right: 10px;
  }
`;



const Total = styled.div`
  display: flex;
  margin-bottom: 10px;
  text-align: center;
  h4 {
    margin-right: 10px;
  }
`;
const ProductName = styled.div`
  display: flex;
  margin-bottom: 10px;
  text-align: center;
  h4 {
    margin-right: 10px;
  }
`;

const TableBox = styled.div`
  width: 20%;
  margin-top: 30px;
`;

const Button = styled.button`
  background-color: #08a3f4;
  color: white;
  margin-top: 20px;
  border: 2px solid #08a3f4;
  height: 40px;
  width: 70%;
  cursor: pointer;
  font-family: Poppins, sans-serif;
  margin-left: 50px;
  font-size: 16px;
  font-weight: 500;
  &:hover {
    background-color: #ffff;
    color: black;
  }
`;

const Table = styled.table`
  border-collapse: collapse;
  text-align: center;
  width: 100%;
  float: right;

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
const SectionContainer = styled.div`
  border: thick double #d4d4d4;
  padding-top: 30px;
  width: 55%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin-bottom: 20px;
  margin-top: 5px;
  margin-right: 40px;

`;
const ProductNdBillSec = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;
const QuantityNdTotalDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: left;
  flex-direction: column;
`;

export const PlaceOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  //Calculate Price
  const addDecimals = (num) => {
    return Math.round((num * 100) / 100).toFixed(2);
  };

  cart.itemsPrice = addDecimals(
    cart.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  );

  //SHIPPING PRICE
  cart.shippingPrice = addDecimals(cart.itemsPrice > 100 ? 0 : 100);
  cart.taxPrice = addDecimals(Number((0.005 * cart.itemsPrice).toFixed(2)));
  cart.totalPrice = (
    Number(cart.itemsPrice) +
    Number(cart.shippingPrice) +
    Number(cart.taxPrice)
  ).toFixed(2);

  const orderCreate = useSelector((state) => state.orderCreate) || {};
  const { order, success, error } = orderCreate;

  useEffect(() => {
    console.log("success:", success);
    console.log("order:", order);
    if (success) {
      console.log("navigating to:", `/order/${order._id}`);
      navigate(`/order/${order._id}`);
      console.log(order._id);
      dispatch({ type: ORDER_CREATE_RESET });
    }
  }, [navigate, dispatch, success, order]);

  const placeOrderHandler = () => {
    dispatch(
      createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      })
    );
  };

  return (
    <>
      <Navbar />
      <Container>
        <OrderDetails>
          <OrderDetailsBox>
            <OrderBox>
              <i className="fas fa-user"></i>
            </OrderBox>
            <CustomerSection>
              <h4>Customer</h4>
              <p>Name: {userInfo.name}</p>
              <p>Email: {userInfo.email}</p>
            </CustomerSection>
            <OrderBox>
              <i className="fas fa-truck-moving"></i>
            </OrderBox>
            <OrderInfo>
              <h4>Order Info</h4>
              <p>Shipping: {cart.shippingAddress.country}</p>
              <p>Pay Method: {cart.paymentMethod}</p>
            </OrderInfo>
            <OrderBox>
              <i className="fas fa-map-marker-alt"></i>
            </OrderBox>
            <DeliverTo>
              <h4>Deliver to</h4>
              <p>
                Address: {cart.shippingAddress.city},{" "}
                {cart.shippingAddress.address},{" "}
                {cart.shippingAddress.postalCode}
              </p>
            </DeliverTo>
          </OrderDetailsBox>
        </OrderDetails>
        <ProductNdBillSec>
          <SectionContainer>
            {cart.cartItems.length === 0 ? (
              <p>Your Cart is Empty</p>
            ) : (
              <>
                {cart.cartItems.map((item, index) => (
                  <OrderProductRow key={index}>
                    <div>
                      <img
                        style={{
                          width: "100px",
                          height: "100px",
                          padding: "5px",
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
                        <h4>Quantity: </h4>
                        <h5>{item.qty}</h5>
                      </Quantity>
                      <Total>
                        <h4>Sub-Total: </h4>
                        <h5> ₹ {item.qty * item.price}</h5>
                      </Total>
                    </QuantityNdTotalDiv>
                  </OrderProductRow>
                ))}
              </>
            )}
          </SectionContainer>
          <TableBox>
            <Table>
              <tbody>
                <tr>
                  <th>Product</th>
                  <td>₹ {cart.itemsPrice}</td>
                </tr>
                <tr>
                  <th>Shipping</th>
                  <td>₹ {cart.shippingPrice}</td>
                </tr>
                <tr>
                  <th>Tax</th>
                  <td>₹ {cart.taxPrice}</td>
                </tr>
                <tr>
                  <th>Total</th>
                  <td>₹ {cart.totalPrice}</td>
                </tr>
              </tbody>
            </Table>
            {cart.cartItems.length === 0 ? null : (
              <Button type="submit" onClick={placeOrderHandler}>
                Place Order
              </Button>
            )}
            {error}
          </TableBox>
        </ProductNdBillSec>
      </Container>
      <Footer />
    </>
  );
};
