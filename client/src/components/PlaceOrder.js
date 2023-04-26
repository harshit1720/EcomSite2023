import styled from "styled-components";
import logo from "../images/img_1.webp";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { ORDER_CREATE_RESET } from "../redux/Constants/OrderConstants";
import { createOrder } from "../redux/Actions/OrderActions.js";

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

const TableBox = styled.div`
  width: 30%;
  margin-top: 30px;
`;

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
          <CustomerSection>
            <OrderBox>
              <i className="fas fa-user"></i>
            </OrderBox>
            <h5>
              <strong>CUSTOMER</strong>
            </h5>
            <p>{userInfo.name}</p>
            <p>{userInfo.email}</p>
          </CustomerSection>
          <OrderBox>
            <i className="fas fa-truck-moving"></i>
          </OrderBox>
          <OrderInfo>
            <h5>
              <strong>ORDER info</strong>
            </h5>
            <p>Shipping: {cart.shippingAddress.country}</p>
            <p>Pay MEthod: {cart.paymentMethod}</p>
          </OrderInfo>
          <OrderBox>
            <i className="fas fa-map-marker-alt"></i>
          </OrderBox>
          <DeliverTo>
            <h5>
              <strong>Deliver to</strong>
            </h5>
            <p>
              Address: {cart.shippingAddress.city},{" "}
              {cart.shippingAddress.address}, {cart.shippingAddress.postalCode}
            </p>
          </DeliverTo>
        </OrderDetails>

        {cart.cartItems.length === 0 ? (
          <p>Your Cart is Empty</p>
        ) : (
          <>
            {cart.cartItems.map((item, index) => (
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
          </>
        )}

        <TableBox>
          <Table>
            <tbody>
              <tr>
                <th>PRODUCT</th>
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
        </TableBox>
        {cart.cartItems.length === 0 ? null : (
          <Button type="submit" onClick={placeOrderHandler}>
            PLACE ORDER
          </Button>
        )}
        {error}
      </Container>
    </>
  );
};
