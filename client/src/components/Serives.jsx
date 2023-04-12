import React from "react";
import styled from "styled-components";
import EmojiIcon from "@material-ui/icons/EmojiEmotions";
import PaymentIcon from "@material-ui/icons/Payment";
import KeyboardReturnIcon from "@material-ui/icons/KeyboardReturn";
const Container = styled.div`
  margin-top: 50px;
  margin-bottom: 50px;
`;
const Wrapper = styled.div`
  display: flex;
  justify-content: space-evenly;
`;
const HappyCustomer = styled.div`
  padding: 20px;
  border: 2px solid black;
  display: flex;
  justify-content: space-evenly;
  width: 15%;
  -webkit-box-shadow: inset 0px 0px 42px -18px rgba(0,0,0,0.75);
`;
const SecurePayment = styled.div`
  border: 2px solid black;
  padding: 20px;
  display: flex;
  justify-content: space-evenly;
  width: 15%;
  -webkit-box-shadow: inset 0px 0px 42px -18px rgba(0,0,0,0.75);
`;
const Return = styled.div`
  border: 2px solid black;
  padding: 20px;
  display: flex;
  justify-content: space-evenly;
  width: 15%;
  -webkit-box-shadow: inset 0px 0px 42px -18px rgba(0,0,0,0.75);
`;
const Serives = () => {
  return (
    <Container>
      <Wrapper>
        <HappyCustomer>
          <EmojiIcon />
          Happy Customer
        </HappyCustomer>

        <SecurePayment>
          <PaymentIcon />
          Secure Payment
        </SecurePayment>

        <Return>
          <KeyboardReturnIcon /> 14-Days Returns
        </Return>
      </Wrapper>
    </Container>
  );
};

export default Serives;
