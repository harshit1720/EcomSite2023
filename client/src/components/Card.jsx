import * as React from "react";
import Favorite from "@material-ui/icons/FavoriteBorderOutlined";
import styled from "styled-components";

const CardWrapper = styled.div`
  width: 250px;
  height: 340px;
  overflow: hidden;
  box-shadow: 0px 0px 15px -5px;
  border-radius: 20px;
  transition: 0.3s;
  margin-left: 25px;
  animation: ease-in-out;
  margin-bottom: 50px;
  cursor: pointer;
  &:hover {
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 50);
  }
`;

const ProductImage = styled.img`
  width: 300px;
  height: 200px;
  object-fit: contain;
  margin-top: 10px;

  border-radius: 10px;
`;

const Title = styled.h2`
  font-size: 20px;
  font-weight: 600;
  margin-left: 1rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Description = styled.p`
  margin-left: 1rem;
  font-size: 15px;
  margin-bottom: 10px;
`;

const Price = styled.p`
  font-size: 20px;
  font-weight: 400;
  margin-left: 1rem;
`;

const ButtonWrapper = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
`;

const AddToCartButton = styled.button`
  padding: 5px;
  width: 140px;
  height: 35px;
  border-radius: 30px;
  margin-left: 1rem;
  background: linear-gradient(90deg, #4776e6 0%, #e954e2 75%);

  color: #fff;
  border: none;
  &:hover {
    background: black;
  }

  cursor: pointer;
`;

const WishlistButton = styled.button`
  padding: 10px;
  margin-right: 1rem;
  background-color: transparent;
  border: none;
  cursor: pointer;
`;

const Card = (props) => {
  return (
    <>
      <CardWrapper>
        <ProductImage src={props.imgURL} alt="" />
        <Title>{props.title}</Title>
        <Description></Description>
        <Price>{props.price}</Price>
        <ButtonWrapper>
          <AddToCartButton>Add to cart</AddToCartButton>
          <WishlistButton>
            <Favorite />
          </WishlistButton>
        </ButtonWrapper>
      </CardWrapper>
    </>
  );
};

export default Card;
