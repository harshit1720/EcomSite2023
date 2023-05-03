import React from "react";
import styled from "styled-components";
import { Card, IconButton } from "@material-ui/core";
import { Delete } from "@material-ui/icons";
import Footer from "./../components/Footer";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { addtoCart, removefromcart } from "../redux/Actions/cartActions.js";
import img from "../images/emptybag.png";

const Container = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  margin: 80px;
`;
const Button = styled.button`
  width: 150px;
  height: 32px;
  border: 2px solid black;
  margin-bottom: 30px;
  background-color: white;
  color: black;
  cursor: pointer;
  &:hover {
    background-color: black;
    color: white;
    box-shadow: 5px 5px 5px rgba(0, 0, 0, 0.8);
  }
`;

const BagIcon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
`;

const LeftContainer = styled.div`
  width: 60%;
  margin-left: 60px;
`;

const RightContainer = styled.div`
  width: 300px;
  margin-right: 50px;
  margin-top: 30px;
`;

const Heading = styled.h2`
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 20px 0;
  font-family: Poppins, sans-serif;
`;

const ProductContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  width: 100%;
  background-color: #f7f5f5;
`;

const ProductImage = styled.img`
  width: 100px;
  height: 100px;
  margin: 20px;
  cursor: pointer;
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const ProductDet = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const ProductTitle = styled.span`
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 10px;
  font-family: Poppins, sans-serif;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const ProductQuantity = styled.span`
  font-size: 14px;
  margin-right: 10px;
`;

const ProductSize = styled.span`
  font-size: 14px;
`;

const ProductPrice = styled.span`
  font-size: 16px;
  font-weight: 700;
  font-family: Poppins, sans-serif;
  margin-top: 20px;
`;

// const WishlistButton = styled(IconButton)`
//   margin-right: 10px;
// `;

const DeleteButton = styled(IconButton)`
  margin-right: 10px;
`;

const TotalContainer = styled(Card)`
  margin-top: 75px;
  padding: 20px;
`;

const TotalList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const TotalListItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  font-size: 14px;
`;

const HorizontalLine = styled.hr`
  border: 1px solid #ccc;

  margin: 20px 0;
  border-style: dashed;
`;

const OrderTotal = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: 700;

  margin-bottom: 20px;
`;

const ProceedToPayButton = styled.button`
  height: 40px;
  width: 100%;
  font-family: Poppins, sans-serif;
  background-color: #08a3f4;
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  border: 2px solid #08a3f4;

  margin-top: 100px;
  cursor: pointer;
  &:hover {
    background-color: white;
    color: #08a3f4;
  }
`;

const Emptycart = styled.div`
  width: 90vw;
  height: 90vh;
  display: flex;
  align-items: center;
  text-align: center;
  margin: 0px;
  justify-content: center;
`;

const ImageConatiner = styled.div`
  margin-left: 100px;

  img {
    height: 500px;
    width: 500px;
    border: none;
  }
`;

const CheckoutPage = () => {
  const location = useLocation();
  const id = location.pathname.split("/")[2];
  const qty = location.search ? Number(location.search.split("=")[1]) : 1;
  console.log(qty);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const total = cartItems.reduce((a, i) => a + i.qty * i.price, 0).toFixed(2);

  useEffect(() => {
    if (id) {
      dispatch(addtoCart(id, qty));
    }
  }, [dispatch, id, qty]);

  const checkOutHandler = () => {
    navigate("/login?redirect=/shipping");
  };
  const RemoveFromCartHandle = (id) => {
    dispatch(removefromcart(id));
  };

  return (
    <>
      <Navbar />
      <Container>
        {cartItems.length === 0 ? (
          <>
            <Emptycart>
              <p style={{ fontSize: "25px", fontFamily: "sans-serif" }}>
                Your cart is empty click here
                <Link
                  to="/"
                  style={{
                    fontSize: "18px",
                    color: "#08a3f4",
                    textDecoration: "none",
                    fontFamily: "sans-serif",
                  }}
                >
                  <h2>Shop Now</h2>
                </Link>
              </p>
              <ImageConatiner>
                <img src={img} alt="empty cart" />
              </ImageConatiner>
            </Emptycart>
          </>
        ) : (
          <>
            <LeftContainer>
              <Heading>Checkout</Heading>
              <Link to="/">
                <Button>Continue Shopping</Button>
              </Link>
              {cartItems.map((item) => (
                <Card
                  style={{
                    marginBottom: "30px",
                  }}
                >
                  <ProductContainer key={item._id}>
                    <ProductDet>
                      <ProductImage src={item.image} alt={item.name} />
                      <ProductInfo>
                        <ProductTitle>{item.name}</ProductTitle>
                        <div>
                          <ProductQuantity>
                            Quantity:
                            <select
                              value={item.qty}
                              onChange={(e) =>
                                dispatch(
                                  addtoCart(
                                    item.product,
                                    Number(e.target.value)
                                  )
                                )
                              }
                              style={{
                                marginLeft: "20px",
                                border: "none",
                                cursor: "pointer",
                                fontSize: "15px",
                              }}
                            >
                              {[...Array(item.countInStock).keys()].map((x) => (
                                <option
                                  key={x + 1}
                                  value={x + 1}
                                  style={{
                                    fontSize: "10px",
                                    width: "20px",
                                    height: "20px",
                                  }}
                                >
                                  {x + 1}
                                </option>
                              ))}
                            </select>
                          </ProductQuantity>
                          <ProductSize>Size: M</ProductSize>
                        </div>
                        <ProductPrice>Rs {item.price}</ProductPrice>
                      </ProductInfo>
                    </ProductDet>
                    <BagIcon>
                      <DeleteButton
                        aria-label="Delete"
                        onClick={() => RemoveFromCartHandle(item.product)}
                      >
                        <Delete />
                      </DeleteButton>
                    </BagIcon>
                  </ProductContainer>
                </Card>
              ))}
            </LeftContainer>
            <RightContainer>
              <TotalContainer
                style={{ background: "#F7F5F5", borderRadius: "10px" }}
              >
                <TotalList>
                  <TotalListItem>
                    <span>Bag Total:</span>
                    <span>Rs {total}</span>
                  </TotalListItem>
                </TotalList>
                <HorizontalLine />
                <OrderTotal>
                  <span>Order Total:</span>
                  <span>Rs {total}</span>
                </OrderTotal>
                <ProceedToPayButton onClick={checkOutHandler}>
                  Checkout
                </ProceedToPayButton>
              </TotalContainer>
            </RightContainer>
          </>
        )}
      </Container>

      <Footer />
    </>
  );
};

export default CheckoutPage;
