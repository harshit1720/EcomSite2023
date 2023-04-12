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
`;
const SecurePayment = styled.div`
  border: 2px solid black;
  padding: 20px;
  display: flex;
  justify-content: space-evenly;
  width: 15%;
`;
const Return = styled.div`
  border: 2px solid black;
  padding: 20px;
  display: flex;
  justify-content: space-evenly;
  width: 15%;
`;

const Desc = styled.div``;
const P = styled.p`
  font-size: 10px;
`;
const Serives = () => {
  return (
    <Container>
      <Wrapper>
        <HappyCustomer>
          <EmojiIcon />
          <Desc>
            Happy Customer
            <P>Good packing and quality products</P>
          </Desc>
        </HappyCustomer>

        <SecurePayment>
          <PaymentIcon />
          <Desc>
            Secure Payment
            <P>Secure Online Transaction</P>
          </Desc>
        </SecurePayment>

        <Return>
          <KeyboardReturnIcon />
          <Desc>
            14-Days Returns
            <P>Shop with Confidence</P>
          </Desc>
        </Return>
      </Wrapper>
    </Container>
  );
};

export default Serives;
