import React, { useState } from "react";
import styled from "styled-components";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { saveShippingAddress } from "../redux/Actions/cartActions.js";
import { Navigate, useNavigate } from "react-router-dom";
import Footer from "./Footer";

const Shipping = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const [address, setAddress] = useState(shippingAddress.address);
  const [city, setCity] = useState(shippingAddress.city);
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode);
  const [country, setCountry] = useState(shippingAddress.country);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    navigate("/payment");
  };
  return (
    <>
      <Navbar />
      <StyledContainer>
        <StyledHeading>DELIVERY ADDRESS</StyledHeading>
        <FormContainer>
          <form onSubmit={submitHandler}>
            <StyledInput
              type="text"
              placeholder="Enter Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <StyledInput
              type="text"
              placeholder="Enter City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <StyledInput
              type="text"
              placeholder="Enter Postal Code"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
            />
            <StyledInput
              type="text"
              placeholder="Enter Country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            />
            <ButtonContainer>
              <StyledButton type="submit">Continue</StyledButton>
            </ButtonContainer>
          </form>
        </FormContainer>
      </StyledContainer>
      <Footer />
    </>
  );
};

export default Shipping;

const StyledContainer = styled.div`
  display: block;
  margin-bottom: 50px;
  margin-top: 100px;
`;
const FormContainer = styled.div`
  display: grid;
  justify-content: center;
  align-items: center;
  margin-left: 250px;
`;

const StyledHeading = styled.h6`
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 50px;
`;

const StyledInput = styled.input`
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid #ccc;
  margin-bottom: 1rem;
  width: 100%;
  max-width: 400px;
`;

const StyledButton = styled.button`
  background-color: #08a3f4;
  color: #fff;
  padding: 0.5rem;
  font-weight: 600;
  letter-spacing: 1px;
  width: 150px;
  cursor: pointer;
  font-size: 16px;
  display: grid;
  border: 2px solid #08a3f4;
  &:hover {
    background-color: white;
    color: #08a3f4;
  }
`;
const ButtonContainer = styled.div`
  margin-left: 140px;
  margin-top: 20px;
`;
