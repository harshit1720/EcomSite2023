import React from "react";
import styled from "styled-components";
import { TextField, Button } from "@material-ui/core";
import {
  PersonOutline,
  EmailOutlined,
  PhoneOutlined,
} from "@material-ui/icons";
import img from "../images/contact.jpg";
import { Navbar } from "../components/Navbar";
import Footer from "../components/Footer";

const ContactContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f8f8f8;
`;

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0px 3px 15px rgba(0, 0, 0, 0.2);
  padding: 2rem;
  width: 80%;
  max-width: 800px;
  margin-left: 2rem;
`;

const FormTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #2d2d2d;
`;

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-bottom: 1rem;
`;

const IconContainer = styled.div`
  display: flex;
  align-items: center;
  margin-right: 0.5rem;
`;

const StyledTextField = styled(TextField)`
  .MuiOutlinedInput-root {
    border-radius: 5px;
  }
`;

const StyledButton = styled(Button)`
  && {
    background-color: #f44336;
    color: #fff;
    border-radius: 5px;
    margin-top: 1rem;
  }
`;

const ContactImg = styled.img`
  width: 100%;
  max-width: 350px;

  height: auto;
  object-fit: cover;
  border-radius: 10px;
  box-shadow: 0px 3px 15px rgba(0, 0, 0, 0.2);
`;

const Contact = () => {
  return (
    <>
      <Navbar />
      <ContactContainer>
        <ContactImg src={img} alt="Contact" />
        <FormContainer>
          <FormTitle>Contact Us</FormTitle>
          <InputContainer>
            <IconContainer>
              <PersonOutline />
            </IconContainer>
            <StyledTextField label="Name" variant="outlined" />
          </InputContainer>
          <InputContainer>
            <IconContainer>
              <EmailOutlined />
            </IconContainer>
            <StyledTextField label="Email" variant="outlined" />
          </InputContainer>
          <InputContainer>
            <IconContainer>
              <PhoneOutlined />
            </IconContainer>
            <StyledTextField label="Phone Number" variant="outlined" />
          </InputContainer>
          <StyledButton variant="contained">Submit</StyledButton>
        </FormContainer>
      </ContactContainer>
      <Footer />
    </>
  );
};

export default Contact;
