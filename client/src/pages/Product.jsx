import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Rating } from "@material-ui/lab";

import { Navbar } from "../components/Navbar";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { publicRequest } from "../axios";
import AddProduct from "../components/AddProduct";

const Container = styled.div`
  display: flex;
  margin-top: 50px;
  margin-bottom: 50px;
  margin-left: 50px;
  width: 900px;
 
  justify-content: space-between;
  
`;

const LeftSection = styled.div`
  display: flex;

  
  align-items: center;
  margin-right: 50px;
  
`;

const MainImage = styled.img`
  height: 400px;
  margin-bottom: 20px;
  margin-left: 2rem;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1);
  &:hover {
    transform: scale(1.1);
  }
`;

const SubImagesContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 1rem;
  border: 1 solid lightgray;
  &:hover{
    transform: scale(1.1);
  }
`;

const SubImage = styled.img`
padding: 10px;
width: 100px;
  height: 90px;
  margin-left: 1rem;
  margin-right: 10px;
  cursor: pointer;
  object-fit: contain;

  &:last-child {
    margin-right: 0;
  }
`;

const RightSection = styled.div`
  flex: 1;
  display: grid;
  padding: 70px;
  flex-direction: column;
  margin-top: 10px;
`;

const ProductName = styled.h1`
  margin-bottom: 20px;
`;

const ProductPrice = styled.h2`
  margin-bottom: 20px;
`;

const ProductDescription = styled.p`
width: 700px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  text-align: justify
`;

const QantityButtonContainer = styled.div`
display: flex;

`
const QuantityContainer = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  border: 1px solid gray;
  width: 180px;
  padding-left: 10px;
  height: 50px;
`;

const QuantityLabel = styled.span`
  font-size: 20px;
  font-weight: 100;
  
`;

const QuantityButton = styled.button`
  background: white;
  border: none;
  color: teal;
  font-size: 20px;
  font-weight: bold;
  height: 40px;
  width: 40px;
  margin: 0 5px;
  cursor: pointer;

  &:hover {
    background-color: teal;
    color: white;
    border-radius: 50%;
    
  }
`;

const QuantityValue = styled.span`
  font-size: 20px;
  font-weight: 200;
  margin: 0 10px;
`;

const AddToCartButton = styled.button`
  background-color: teal;
  border: none;
  color: #fff;
  font-size: 15px;
  margin-left: 1rem;
  height: 50px;
  width: 150px;

  cursor: pointer;

  &:hover {
    background-color: #fff;
    color: #333;
    border: 1px solid #333;
  }
`;

const Product = () => {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (value) => {
    setQuantity(Math.max(quantity + value, 1));
  };
  const location = useLocation();
  const id = location.pathname.split("/")[2];

  const [product, setProduct] = useState({});

  const Dispatch = useDispatch();

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await publicRequest.get("/products/find/" + id);
        setProduct(res.data.product);
      } catch (err) {}
    };
    getProduct();
  }, [id]);

  const handleQuantity = (type) => {
    if (type === "des") {
      quantity > 1 && setQuantity(quantity - 1);
    } else {
      setQuantity(quantity + 1);
    }
  };

  const handleClick = () => {
    //update cart
    Dispatch(AddProduct({ ...product, quantity }));
  };
  return (
    <>
      <Navbar />
      <Container>
        <LeftSection>
          <SubImagesContainer>
            <SubImage src={product.imgURL} alt="Sub Image" />
            <SubImage src={product.imgURL} alt="Sub Image" />
            <SubImage src={product.imgURL} alt="Sub Image" />
            
          </SubImagesContainer>
          <MainImage src={product.imgURL} alt="Product Image" />
        </LeftSection>
        <RightSection>
          <Rating name="rating" value={4} max={5} ></Rating>
          <ProductName>{product.title}</ProductName>

          <ProductPrice>Rs: {product.price}</ProductPrice>

          <ProductDescription>{product.desc}</ProductDescription>
          <QantityButtonContainer>

          <QuantityContainer>
            <QuantityLabel>Qnt:</QuantityLabel>
            <QuantityButton onClick={() => handleQuantityChange(-1)}>
              -
            </QuantityButton>
            <QuantityValue>{quantity}</QuantityValue>
            <QuantityButton onClick={() => handleQuantityChange(1)}>
              +
            </QuantityButton>
          </QuantityContainer>
            <AddToCartButton>Add to Cart</AddToCartButton>
          </QantityButtonContainer>
            
        </RightSection>
      </Container>
    </>
  );
};

export default Product;
