import React from "react";
import styled from "styled-components";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";
import { TextField, Button } from "@material-ui/core";
import logo from "../images/logo.png";

const FooterContainer = styled.div`
height: 350px;
  background-color: #f3deba;
  padding: 30px;
  color: #a9907e;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction : column;
`;
const Wrapper = styled.div`
  background-color: #f3deba;
  padding: 30px;
  height: 350px;
  width: 900px;
`;

const Image = styled.img`
box-shadow: 0px -4px 8px 0px rgba(0,0,0,0.75);
  width: 150px;
  height: 150px;
  border-radius: 50%;
  position: absolute;
`;
const Imagediv = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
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
  color: #a9907e;
  font-weight: bold;
  margin-right: 20px;
  cursor: pointer;
  &:hover {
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
  color: #a9907e;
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
    background-color: #a9907e;
    color: #fff;
    &:hover {
      background-color: #675d50;
    }
  }
`;
const FooterCopyRight = styled.div`
  font-size: 15px;
  font-weight: 400;
  font-family: sans-serif;
  text-align: center;
  margin-top: 20px;
  margin-bottom: 20px;
`;

const BottomFoot = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;
const BottomText = styled.p`
font-weight: 400;
font-size: 40px;
margin-right: 30px;
font-family: 'Sacramento', cursive;
`

const Footer = () => {
  return (
    <>
      <FooterContainer>
          <Imagediv>
            <Image src={logo} />
          </Imagediv>
        <Wrapper>
          <hr style={{ borderColor: "#675D50" }} />
          <FooterLinks>
            <FooterLink href="#">Home</FooterLink>
            <hr style={{ borderColor: "#675D50" }} />
            <FooterLink href="#">Products</FooterLink>
           
            <FooterLink href="#"> </FooterLink>
            
            <FooterLink href="#">FAQ</FooterLink>
            <hr style={{ borderColor: "#675D50" }} />
            <FooterLink href="#">Contact Us</FooterLink>
          </FooterLinks>
          <hr style={{ borderColor: "#675D50" }} />
          <FooterInfo>
            <FooterInfoSection>
              <FooterInfoTitle>Information</FooterInfoTitle>
              <FooterInfoText>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                dapibus, nibh a luctus dictum, leo odio eleifend ipsum, sed
                vulputate quam sem id orci.
              </FooterInfoText>
            </FooterInfoSection>
            <hr style={{ borderColor: "#675D50" }} />
            <FooterInfoSection>
              <FooterInfoTitle>About</FooterInfoTitle>
              <FooterInfoText>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                dapibus, nibh a luctus dictum, leo odio eleifend ipsum, sed
                vulputate quam sem id orci.
              </FooterInfoText>
            </FooterInfoSection>
            <hr style={{ borderColor: "#675D50" }} />
            <FooterInfoSection>
              <FooterInfoTitle>Contact</FooterInfoTitle>
              <FooterInfoText style={{width: "200px" , height: "50px",marginLeft: "35px"}}>
                Phone: +919999999999
                Address: Location
              </FooterInfoText>
            </FooterInfoSection>
          </FooterInfo>
          <hr style={{ borderColor: "#675D50" }} />
          <BottomFoot>
          <BottomText>
          Let's Connect
</BottomText>
            <FooterIcons>
              <FooterIcon href="#">
                <FaInstagram style={{ height: "25px", width: "25px" }} />
              </FooterIcon>
              <FooterIcon href="#">
                <FaFacebook style={{ height: "25px", width: "25px" }} />
              </FooterIcon>
              <FooterIcon href="#">
                <FaLinkedin style={{ height: "25px", width: "25px" }} />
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
        </Wrapper>
      </FooterContainer>
      <FooterCopyRight>
        Copyright © 2023 ShopSide. All Rights Reserved.
      </FooterCopyRight>
    </>
  );
};

export default Footer;
