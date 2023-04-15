import React from "react";
import styled from "styled-components";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";
import { TextField, Button } from "@material-ui/core";

const FooterContainer = styled.div`
  background-color: #ffffff;
  padding: 30px;
`;

const FooterLinks = styled.div`
  display: flex;
  text-align: center;
  justify-content: space-around;
  margin-top: 20px;
  margin-bottom: 20px;
  text-transform: uppercase;
`;

const FooterLink = styled.a`
  text-decoration: none;
  color: black;
  font-weight: bold;
  margin-right: 20px;
  cursor: pointer;
  &:hover {
    color: teal;
    transform: scaleX(1.1);
  }
`;

const FooterInfo = styled.div`
  display: flex;
  margin-top: 30px;
  justify-content: space-between;
  margin-bottom: 20px;
`;

const FooterInfoSection = styled.div`
  width: 30%;
  margin-top: 5px;
  margin-bottom: 5px;
`;

const FooterInfoTitle = styled.h3`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
  text-align: center;
  text-transform: uppercase;
`;

const FooterInfoText = styled.p`
  font-size: 14px;
  text-align: center;
`;

const FooterIcons = styled.div`
  display: flex;
  font-size: 30px;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  margin-bottom: 20px;
`;

const FooterIcon = styled.a`
  margin-right: 20px;
  color: black;
  &:hover {
    color: teal;
    transform: scale(1.1);
  }
`;

const FooterInputContainer = styled.div`
  display: flex;
  justify-content: center;
`;

const FooterInput = styled(TextField)`
  && {
    margin-right: 10px;
  }
`;

const FooterButton = styled(Button)`
  && {
    background-color: #555;
    color: #fff;
    &:hover {
      background-color: #333;
    }
  }
`;
const FooterCopyRight = styled.div`
  font-size: 15px;
  font-weight: 400;
  font-family: sans-serif;
  text-align: center;
  margin-bottom: 30px;
`;

const BottomFoot = styled.div`
  border: 1px solid red;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Footer = () => {
  return (
    <>
      <FooterContainer>
        <hr />
        <FooterLinks>
          <FooterLink href="#">Home</FooterLink>
          <hr />
          <FooterLink href="#">Products</FooterLink>
          <hr />
          <FooterLink href="#">Categories</FooterLink>
          <hr />
          <FooterLink href="#">FAQ</FooterLink>
          <hr />
          <FooterLink href="#">Contact Us</FooterLink>
        </FooterLinks>
        <hr />
        <FooterInfo>
          <FooterInfoSection>
            <FooterInfoTitle>Information</FooterInfoTitle>
            <FooterInfoText>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              dapibus, nibh a luctus dictum, leo odio eleifend ipsum, sed
              vulputate quam sem id orci.
            </FooterInfoText>
          </FooterInfoSection>
          <hr />
          <FooterInfoSection>
            <FooterInfoTitle>About</FooterInfoTitle>
            <FooterInfoText>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              dapibus, nibh a luctus dictum, leo odio eleifend ipsum, sed
              vulputate quam sem id orci.
            </FooterInfoText>
          </FooterInfoSection>
          <hr />
          <FooterInfoSection>
            <FooterInfoTitle>Contact</FooterInfoTitle>
            <FooterInfoText>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              dapibus, nibh a luctus dictum, leo odio eleifend ipsum, sed
              vulputate quam sem id orci.
            </FooterInfoText>
          </FooterInfoSection>
        </FooterInfo>
        <hr />
        <BottomFoot>
          <FooterIcons>
            <FooterIcon href="#">
              <FaInstagram />
            </FooterIcon>
            <FooterIcon href="#">
              <FaFacebook />
            </FooterIcon>
            <FooterIcon href="#">
              <FaLinkedin />
            </FooterIcon>
          </FooterIcons>
          <FooterInputContainer>
            <FooterInput
              id="email-input"
              label="Enter your email"
              variant="outlined"
              size="small"
            />
            <FooterButton variant="contained">Send</FooterButton>
          </FooterInputContainer>
        </BottomFoot>
      </FooterContainer>
      <FooterCopyRight>
        Copyright © 2023 ShopSide. All Rights Reserved.
      </FooterCopyRight>
    </>
  );
};

export default Footer;
