import React, { useState } from "react";
import styled from "styled-components";
import button from "../images/button.png";
import { Link } from "react-router-dom";
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 50px;
  margin-bottom: 100px;
  margin-top: 100px;
`;

const Wrapper = styled.div`

  height: 350px;
  width: 90%;
  display: flex;
`;

const Image = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: 60% 30%;
`;
const ImageText = styled.p`
  position: absolute;
  background: black;
  color: white;
  padding: 5px;
  font-size: 40px;
  object-position: 60% 30%;
  font-weight: 600;
  margin-left: 13%;
  margin-top: 4%;
`;
const ImageText2 = styled.p`
  position: absolute;

  font-size: 20px;

  font-weight: 600;
  margin-left: 5%;
  margin-top: 9%;
  letter-spacing: 1em;
`;
const Button = styled.button`
  position: absolute;
  font-size: 20px;
  font-weight: 600;
  margin-left: 16%;
  margin-top: 12%;
  border: none;
  background: none;
  text-decoration: underline;
  cursor: pointer;
`;

const Slider = () => {
  return (
    <Container>
      <Wrapper>
        <ImageText>#newarrivals</ImageText>
        <ImageText2>Shop Latest trends</ImageText2>
        <Link to="/products">

        <Button>Shop now</Button>
        </Link>
        <Image src="https://img.freepik.com/free-photo/surprised-happy-girl-pointing-left-recommend-product-advertisement-make-okay-gesture_176420-20191.jpg?w=1060&t=st=1681712042~exp=1681712642~hmac=69d8a671d1167b625225aa4d85c68bbe92a17f6721dc77b9627f9de2f4c1d2ef"></Image>
      </Wrapper>
    </Container>
  );
};

export default Slider;
