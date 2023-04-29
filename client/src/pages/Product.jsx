import React, { useEffect, useState } from "react";
import styled from "styled-components";

import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { listProductDetails } from "../redux/Actions/ProductActions.js";
import { Rating } from "../components/Rating";
import Footer from "./../components/Footer";

const StyledImage = styled.img`
  max-height: 400px;
  padding: 1rem;
  width: 100%;
  object-fit: contain;
`;

const ImageItem = styled.img`
  width: 100px;
  display: block;
  cursor: pointer;
  &:hover {
    opacity: 0.8;
  }
`;

const CardWrapper = styled.div`
  max-width: 1100px;
  padding-top: 40px;
  margin: 0 auto 40px;
`;

const Card = styled.div`
  @media screen and (min-width: 992px) {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 1.5rem;
  }
`;

const LeftContainer = styled.div`
  margin-top: 2rem;
`;
const RightContainer = styled.div`
  padding: 2rem 1rem;
  margin-top: 2rem;
`;

const ImageDisplay = styled.div`
  display: flex;
  justify-content: center;
  position: relative;
  transition: all 0.5s ease;
`;

const ImageSelect = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-gap: 0.5rem;
  margin: 0.5rem;
`;

const ProductRating = styled.div`
  color: #ffc107;
`;

const ProductPrice = styled.div`
  margin: 1rem 0;
  font-size: 1rem;

  font-weight: 700;
  p {
    margin: 0.5rem 0;
    font-family: sans-serif;
    font-size: 24px;
  }
  span {
    color: #f64749;
    margin-left: 5px;
    font-family: sans-serif;
  }
`;
const ProductDetail = styled.div`
  margin: 1rem 0;
  h3 {
    color: #12263a;
    padding-bottom: 0.2rem;
    font-weight: 400;
    font-family: sans-serif;
  }
  p {
    font-size: 0.9rem;
    padding: 0.3rem;
    opacity: 0.8;
  }
  ul li {
    margin: 0;
    list-style: none;
    background: url() left center no-repeat;
    background-size: 18px;
    padding-left: 1.7rem;
    margin: 0.4rem 0;
    font-weight: 600;
    opacity: 0.9;
  }
  ul li span {
    font-weight: 400;
  }
`;

const PurchaseInfo = styled.div`
  input {
    width: 60px;
    border: 1.5px solid #ddd;
    border-radius: 25px;
    text-align: center;
    padding: 0.45rem 0.8rem;
    outline: 0;
    margin-right: 0.2rem;
    margin-bottom: 1rem;
  }
  button {
    background: #08a3f4;
    cursor: pointer;
    color: #fff;
    border: 2px solid #08a3f4;
    height: 52px;
    font-size: 18px;

    text-align: center;
    padding: 0.45rem 0.8rem;
    outline: 0;
    margin-left: 1rem;

    &:hover {
      background-color: #fff;
      color: #08a3f4;
    }
  }
`;

const ProductTitle = styled.h2`
  font-size: 24px;
  text-transform: capitalize;
  font-weight: 700;
  font-family: sans-serif;
  position: relative;
  color: #12263a;
  margin: 1rem 0;
`;

const QantityButtonContainer = styled.div`
  display: flex;
  margin-top: 10px;
`;
const QuantityContainer = styled.div`
  display: flex;
  align-items: center;

  border: 1px solid gray;
  width: 60px;
  padding-left: 10px;
  height: 50px;
`;

const QuantityLabel = styled.span`
  font-size: 16px;
  font-weight: 300;
`;

const ProductDetails = () => {
  const [image, setImage] = useState(1);
  const setImageState = (index) => {
    setImage(index);
  };

  const navigate = useNavigate();

  const [qty, setQty] = useState(1);
  const location = useLocation();
  const id = location.pathname.split("/")[2];

  const dispatch = useDispatch(1);

  const productDetails = useSelector((state) => state.productDetails);
  const { loading, error, product } = productDetails;

  useEffect(() => {
    dispatch(listProductDetails(id));
  }, [dispatch, id]);

  //loading
  useEffect(() => {
    dispatch(listProductDetails(id));
  }, [dispatch]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }
  const AddToCartHandle = (e) => {
    e.preventDefault();
    navigate(`/cart/${id}?qty=${qty}`);
  };
  return (
    <>
      <Navbar />

      <CardWrapper>
        <Card>
          <LeftContainer>
            <ImageDisplay>
              {image === 1 && (
                <StyledImage src={product.image} alt="shoes"></StyledImage>
              )}
              {image === 2 && (
                <StyledImage src={product.image} alt="shoes"></StyledImage>
              )}
              {image === 3 && (
                <StyledImage src={product.image} alt="shoes"></StyledImage>
              )}
              {image === 4 && (
                <StyledImage src={product.image} alt="shoes"></StyledImage>
              )}
            </ImageDisplay>

            <ImageSelect>
              <ImageItem
                src={product.image}
                onClick={() => setImageState(1)}
              ></ImageItem>
              <ImageItem
                src={product.image}
                onClick={() => setImageState(2)}
              ></ImageItem>
              <ImageItem
                src={product.image}
                onClick={() => setImageState(3)}
              ></ImageItem>
              <ImageItem
                src={product.image}
                onClick={() => setImageState(4)}
              ></ImageItem>
            </ImageSelect>
          </LeftContainer>

          <RightContainer>
            <ProductTitle>{product.name}</ProductTitle>

            <ProductRating></ProductRating>
            <ProductPrice>
              <p>
                Rs<span style={{ color: "black" }}>{product.price}</span>
              </p>
              {product.countInStock > 0 ? (
                <span>In Stock</span>
              ) : (
                <span>Unavailable</span>
              )}
            </ProductPrice>
            <ProductRating>
              Reviews
              <Rating
                style={{ marginright: "10px" }}
                value={product.rating}
                text={`${product.numReviews} reviews`}
              />
            </ProductRating>
            <ProductDetail>
              <h3>Product Detail: </h3>
              <p>{product.description}</p>
              {product.countInStock > 0 ? (
                <QantityButtonContainer>
                  <QuantityContainer>
                    <QuantityLabel>Qnt:</QuantityLabel>
                    <select
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                      style={{
                        // marginLeft: "20px",
                        padding: "0px",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      {[...Array(product.countInStock).keys()].map((x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </select>
                  </QuantityContainer>
                  <PurchaseInfo>
                    <button onClick={AddToCartHandle}>Add To Cart</button>
                  </PurchaseInfo>
                </QantityButtonContainer>
              ) : null}
            </ProductDetail>
          </RightContainer>
        </Card>
      </CardWrapper>
      <Footer />
    </>
  );
};

export default ProductDetails;
