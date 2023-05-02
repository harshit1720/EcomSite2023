import React from "react";
import styled from "styled-components";
import { FaInstagram, FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
const FooterContainer = styled.footer`
  background-color: rgb(235, 235, 235, 1);
  padding: 40px 0;
  color: black;
`;
const Title = styled.p`
  font-size: 30px;
  font-weight: 700;
  color: #08a3f4;
`;
const FooterWrapper = styled.div`
  display: flex;
  justify-content: space-evenly;
  align-items: flex-start;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: 0 auto;
  color: black;
`;
const FooterWrapper2 = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin: 0 auto;
  color: black;
  background-color: white;
  width: 100%;
  padding-bottom: 50px;
  margin-top: 50px;
`;

const FooterSection = styled.div`
  margin-right: 50px;
  &:last-of-type {
    margin-right: 0;
  }
`;

const SectionHeading = styled.h4`
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 20px;
  font-family: sans-serif;
  color: black;
`;

const SectionLinkList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  color: black;
`;

const SectionLink = styled.li`
  margin-bottom: 10px;
  color: black;
  font-weight: 300;
  font-stretch: normal;
  font-size: 15px;
  line-height: 20px;
  font-family: Poppins, sans-serif;
  cursor: pointer;
  &:hover {
    color: #08a3f4;
  }
`;

const LocationSubtitle = styled.p`
  font-weight: 300;
  font-stretch: normal;
  font-size: 16px;
  line-height: 30px;
  font-family: Poppins, sans-serif;
  color: black;
`;

const CopyrightText = styled.p`
  font-size: 14px;
  margin: 0;
  color: black;
  margin-top: 10px;
`;

const SocialIconList = styled.ul`
  list-style: none;
  display: flex;
  margin: 0;
  padding: 0;
  justify-content: center;
  color: black;
  margin-top: 2rem;
`;

const SocialIcon = styled.li`
 display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 10px;
  width: 30px;
  height: 30px;
  border-radius: 30px;
  background-color: gray;
  color: white;
  cursor: pointer;
  &:hover {
    color: black;
  }
`;

const TextLink = styled.a`
  font-size: 14px;
  font-family: Poppins, sans-serif;
  margin-top: 10px;
  margin-left: 20px;
  color: black;
  text-decoration: none;
  &:hover {
    color: #08a3f4;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterWrapper>
        <FooterSection>
          <Title>
            Shop<span style={{ color: "black" }}>Side</span>
          </Title>
          <LocationSubtitle>
            <h2
              style={{
                color: "black",
                marginTop: "2rem",
                marginBottom: "1rem",
                fontFamily: "sans-serif",
                fontWeight: 700,
              }}
            >
              Shop Non-Stop On ShopSide
            </h2>
          </LocationSubtitle>
        </FooterSection>
        <FooterSection>
          <SectionHeading>Quick Links</SectionHeading>
          <SectionLinkList>
            <SectionLink>Home</SectionLink>
            <SectionLink>Product</SectionLink>
            <SectionLink>Categories</SectionLink>
            <SectionLink>Product List</SectionLink>
          </SectionLinkList>
        </FooterSection>
        <FooterSection>
          <SectionHeading>Services</SectionHeading>
          <SectionLinkList>
            <SectionLink>Return Policy</SectionLink>
            <SectionLink>Fast Delivery</SectionLink>
            <SectionLink>Security</SectionLink>
            <SectionLink>Safe Payment</SectionLink>
          </SectionLinkList>
        </FooterSection>

        <FooterSection>
          <SectionHeading>Contact</SectionHeading>
          <SectionLinkList>
            <SectionLink>Email: shopside@gmail.com</SectionLink>
            <SectionLink>Mob: +91 9999999999</SectionLink>
            <SectionLink>Social Networks</SectionLink>
            <SectionLink>Address Location</SectionLink>
          </SectionLinkList>
        </FooterSection>
      </FooterWrapper>
      <FooterWrapper2>
       
        <SocialIconList>
          <SocialIcon>
            <FaInstagram style={{ height: "18px", width: "18px" }} />
          </SocialIcon>
          <SocialIcon>
            <FaFacebook style={{ height: "18px", width: "18px" }} />
          </SocialIcon>
          <SocialIcon>
            <FaLinkedin style={{ height: "18px", width: "18px" }} />
          </SocialIcon>
          <SocialIcon>
            <FaTwitter style={{ height: "18px", width: "18px" }} />
          </SocialIcon>
        </SocialIconList>
        <CopyrightText>
          Copyright © 2023 ShopSide. All Rights Reserved.
        </CopyrightText>
        <TextLink href="#">Terms and Conditions | Privacy and Policy</TextLink>
      </FooterWrapper2>
    </FooterContainer>
  );
};

export default Footer;
