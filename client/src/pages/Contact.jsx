import React from "react";

import { Email, Phone, Home, Schedule } from "@material-ui/icons";
import Navbar from "../components/Navbar";
import styled, { createGlobalStyle, css } from "styled-components";
<<<<<<< HEAD
import Footer from "../components/Footer";
=======

>>>>>>> 74b282c1532f12db0fbab19a7b85e963303d55c5
const GlobalStyle = createGlobalStyle`
  html{
    height: 100%;
    overflow-x: hidden;
  }  
  body{
    font-family: Arial, Helvetica, sans-serif;
    
    height:100%;
    margin:0;
    color: black;
  }
`;

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  overflow-y: hidden;
  overflow-x: hidden;
`;

const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 60%;
  max-width: 90%;
  background-color: #f4eeff;

  color: #424874;
  padding: 40px;
`;

const ContactUsHeading = styled.h2`
  font-size: 30px;
  font-weight: 600;
  font-family: sans-serif;
  margin-bottom: 20px;
  margin-left: 80px;
`;

const Text = styled.p`
  font-weight: 600;
  font-size: 15px;
  margin-bottom: 40px;
  margin-left: 80px;
`;

const Form = styled.form`
  display: grid;
  gap: 30px;
  width: 400px;
  margin-left: 80px;
`;

const Input = styled.input`
  width: 70%;
  background: transparent;
  border: 0;
  border-bottom: 2px solid rgba(0, 0, 0, 0.1);
  font-size: 18px;
  padding: 0;
`;

const Button = styled.button`
  background-color: #424874;
  color: #fff;
  border: none;
  width: 70%;
  padding: 10px 20px;
  font-weight: 600;
  font-size: 16px;
  margin-bottom: 30px;
  cursor: pointer;
  &:hover {
    background: linear-gradient(90deg, #f78132, #e69eb9);
    color: black;
    box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.5);
  }
`;

const InfoCard = styled.div`
  position: absolute;
  margin-top: 7px;
  top: 27%;
  right: 17%;
  width: 20%;
  display: flex;
  flex-direction: column;
  background-color: #dcd6f7;
  color: #424874;
  box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.5);

  padding: 20px;
`;

const InfoHeading = styled.h3`
  font-size: 20px;
  font-weight: 600;
  font-family: sans-serif;
  margin-bottom: 10px;
  padding-top: 5px;
`;

const IconContainer = styled.div`
  display: grid;
  align-items: center;
  margin-bottom: 5px;
  margin-top: 1rem;
`;

const Icon = styled.div`
  margin-right: 10px;
  display: flex;
  align-items: center;
`;
const Info = styled.p`
  margin: 10px;
  padding: 3px;
  font-weight: 500;
  font-size: 15px;
`;
const CircleDiv = styled.div`
  position: absolute;
  background-color: #eee3cb;
  width: 630px;
  height: 630px;
  border-radius: 50%;
  bottom: -300px;
  left: 20px;
  z-index: -1;
`;
const CircleDiv2 = styled.div`
  position: absolute;
  background-color: #d7c0ae;
  width: 800px;
  height: 800px;
  border-radius: 50%;
  top: -100px;
  right: -200px;

  z-index: -1;
`;

const Contact = () => {
  return (
<<<<<<< HEAD
    
      <>
        <GlobalStyle />
        <Navbar />
    <Container>
    
     <CircleDiv>

</CircleDiv>
<CircleDiv2>

</CircleDiv2>

      <CardContainer>
        <ContactUsHeading>Contact Us</ContactUsHeading>
        <Text>
          Feel Free to contact us any time. We will get <br /> back to you as
          soon as we can!
        </Text>
        <Form>
          <Input type="text" placeholder="Name" />

          <Input type="email" placeholder="Email " />

          <Input type="textarea" placeholder="Message" />
          <Button>SEND</Button>
        </Form>
        <InfoCard>
          <InfoHeading>Info</InfoHeading>
          <IconContainer>
            <Icon>
              <Email></Email>
              <Info>shopside@gmail.com</Info>
            </Icon>

            <Icon>
              <Phone></Phone>
              <Info>+91 1234567890</Info>
            </Icon>

            <Icon>
              <Home></Home>
              <Info>Location </Info>
            </Icon>

            <Icon>
              <Schedule></Schedule>
              <Info>Open 9:00-AM To 9:00-PM </Info>
            </Icon>
          </IconContainer>
        </InfoCard>
      </CardContainer>
    </Container>
    <Footer />
      </>
=======
    <>
      <GlobalStyle />
      <Navbar />
      <Container>
        <CircleDiv></CircleDiv>
        <CircleDiv2></CircleDiv2>

        <CardContainer>
          <ContactUsHeading>Contact Us</ContactUsHeading>
          <Text>
            Feel Free to contact us any time. We will get <br /> back to you as
            soon as we can!
          </Text>
          <Form>
            <Input type="text" placeholder="Name" />

            <Input type="email" placeholder="Email " />

            <Input type="textarea" placeholder="Message" />
            <Button>SEND</Button>
          </Form>
          <InfoCard>
            <InfoHeading>Info</InfoHeading>
            <IconContainer>
              <Icon>
                <Email></Email>
                <Info>shopside@gmail.com</Info>
              </Icon>

              <Icon>
                <Phone></Phone>
                <Info>+91 1234567890</Info>
              </Icon>

              <Icon>
                <Home></Home>
                <Info>Location </Info>
              </Icon>

              <Icon>
                <Schedule></Schedule>
                <Info>Open 9:00-AM To 9:00-PM </Info>
              </Icon>
            </IconContainer>
          </InfoCard>
        </CardContainer>
      </Container>
    </>
>>>>>>> 74b282c1532f12db0fbab19a7b85e963303d55c5
  );
};

export default Contact;
