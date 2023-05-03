import React, { useState } from "react";
import styled from "styled-components";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import {
  savePaymentMethod,
  saveShippingAddress,
} from "../redux/Actions/cartActions.js";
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

  const [paymentMethod, setPaymentMethod] = useState("PayPal");

  if (!shippingAddress) {
    navigate("/shipping");
  }

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    dispatch(savePaymentMethod(paymentMethod));

    navigate("/placeorder");
  };

  return (
    <>
      <Navbar />
      <StyledContainer>
        <StyledHeading>DELIVERY ADDRESS</StyledHeading>
        <FormContainer>
          <Form onSubmit={submitHandler}>
            <StyledInput
              type="text"
              placeholder="Enter Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
            <StyledInput
              type="text"
              placeholder="Enter City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
            <StyledInput
              type="text"
              placeholder="Enter Postal Code"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              required
            />
            <StyledInput
              type="text"
              placeholder="Enter Country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            />
            <ContainerPayment>
              <Form onSubmit={submitHandler}>
                <h6>SELECT PAYMENT METHOD</h6>
                <PaymentContainer>
                  <RadioContainer>
                    <RadioInput
                      type="radio"
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    ></RadioInput>
                    <label>PayPal OR Credit Card</label>
                  </RadioContainer>
                </PaymentContainer>
              </Form>
            </ContainerPayment>
            <ButtonContainer>
              <StyledButton type="submit">Continue</StyledButton>
            </ButtonContainer>
          </Form>
        </FormContainer>
      </StyledContainer>

      <Footer />
    </>
  );
};

export default Shipping;

const StyledContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin-bottom: 50px;
  margin-top: 100px;
`;
const FormContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;
const Form = styled.form`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const StyledHeading = styled.h6`
  font-size: 24px;
  font-weight: 700;
  font-family: sans-serif;
  text-align: center;
  margin-bottom: 30px;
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
  margin-top: 20px;
`;
const ContainerPayment = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  h6 {
    font-size: 24px;
    font-weight: 700;
    font-family: sans-serif;
    margin-top: 20px;
  }
`;
const PaymentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
`;

const RadioContainer = styled.div`
  display: flex;
  align-items: center;
  margin: 10px 0;

  label {
    font-size: 18px;
    font-weight: 500;
    font-family: sans-serif;
  }
`;

const RadioInput = styled.input`
  margin-right: 10px;
`;

const SubmitButton = styled.button`
  margin-top: 20px;

  background-color: #08a3f4;
  color: #fff;
  border: 2px solid #08a3f4;
  padding: 5px 20px;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  &:hover {
    background-color: #fff;
    color: #08a3f4;
  }
`;
