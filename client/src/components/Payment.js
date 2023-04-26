import React, { useState } from "react";
import Navbar from "./Navbar";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import {
  savePaymentMethod,
  saveShippingAddress,
} from "../redux/Actions/cartActions";
import { Navigate, useNavigate } from "react-router-dom";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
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
`;

const RadioInput = styled.input`
  margin-right: 10px;
`;

const SubmitButton = styled.button`
  margin-top: 20px;
  background-color: #007bff;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #0062cc;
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
      <Container>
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
          </PaymentContainer>
          <SubmitButton type="submit">Continue</SubmitButton>
        </form>
      </Container>
    </>
  );
};
