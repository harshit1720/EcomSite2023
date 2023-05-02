import React, { useState } from "react";
import Navbar from "./Navbar";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import {
  savePaymentMethod,
  saveShippingAddress,
} from "../redux/Actions/cartActions";
import { Navigate, useNavigate } from "react-router-dom";
import Footer from "./Footer";

const ContainerPayment = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 160px;
  margin-bottom: 100px;
  h6 {
    font-size: 24px;
    font-weight: 700;
    font-family: sans-serif;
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
  letter-spacing: 1px;
  background-color: #08a3f4;
  color: #fff;
  border: 2px solid #08a3f4;
  padding: 5px 20px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  &:hover {
    background-color: #fff;
    color: #08a3f4;
  }
`;

export const Payment = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const [paymentMethod, setPaymentMethod] = useState("PayPal");

  if (!shippingAddress) {
    navigate("/shipping");
  }

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate("/placeorder");
  };

  return (
    <>
      <Navbar />
      <ContainerPayment>
        <form onSubmit={submitHandler}>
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
            <SubmitButton type="submit">Continue</SubmitButton>
          </PaymentContainer>
        </form>
      </ContainerPayment>
      <Footer />
    </>
  );
};
