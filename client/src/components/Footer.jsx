import React from "react";
import styled from "styled-components";
import { FaInstagram, FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
const FooterContainer = styled.footer`
  background-color: black;
  padding: 40px 0;
  color: white;
`;
const Title = styled.p`
  font-size: 30px;
  font-weight: 700;
  color: #08a3f4;
`;
const FooterWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: 0 auto;
  color: white;
`;

const FooterSection = styled.div`
  margin-right: 50px;
  &:last-of-type {
    margin-right: 0;
  }
`;

const SectionHeading = styled.h4`
  text-align: center;
  font-size: 20px;
  font-weight: 400;
  margin-bottom: 20px;
  color: #08a3f4;
`;

const SectionLinkList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  color: white;
  text-align: center;
`;

const SectionLink = styled.li`
  margin-bottom: 10px;
  color: white;
  font-weight: 300;
  font-stretch: normal;
  font-size: 15px;
  line-height: 30px;
  font-family: Poppins, sans-serif;
  cursor: pointer;
  &:hover {
    color: #08a3f4;
    transform: scaleX(1.1);
  }
`;

const LocationSubtitle = styled.p`
  font-weight: 300;
  font-stretch: normal;
  font-size: 16px;
  line-height: 30px;
  font-family: Poppins, sans-serif;

  color: white;
`;

const CopyrightText = styled.p`
  font-size: 14px;
  margin: 0;
  color: white;
  margin-top: 2rem;
`;

const SocialIconList = styled.ul`
  list-style: none;
  display: flex;
  margin: 0;
  padding: 0;
  justify-content: center;
  color: white;
  margin-top: 2rem;
`;

const SocialIcon = styled.li`
  margin-right: 10px;
  color: #08a3f4;
  cursor: pointer;
  &:hover {
    color: white;
  }
`;

const TextLink = styled.a`
  font-size: 14px;
  font-family: Poppins, sans-serif;
  margin-top: 2rem;
  margin-left: 20px;
  color: white;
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
          <Title>ShopSide</Title>
          <LocationSubtitle>
            <h2
              style={{
                color: "#08a3f4",
                marginTop: "2rem",
                marginBottom: "1rem",
                fontWeight: 400,
              }}
            >
              Location
            </h2>
            Mumbai Vakola, <br /> Santacruz, Mumbai, MH - 400055 <br /> Indore
            Scheme No. 71, <br /> Gumasta Nagar, Indore, MP- 452009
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
          <SectionHeading>Top Products</SectionHeading>
          <SectionLinkList>
            <SectionLink>Men</SectionLink>
            <SectionLink>Women</SectionLink>
            <SectionLink>Kids</SectionLink>
            <SectionLink>All Products</SectionLink>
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
      <FooterWrapper>
        <CopyrightText>
          Copyright © 2023 ShopSide. All Rights Reserved.
        </CopyrightText>
        <SocialIconList>
          <SocialIcon>
            <FaInstagram style={{ height: "25px", width: "25px" }} />
          </SocialIcon>
          <SocialIcon>
            <FaFacebook style={{ height: "25px", width: "25px" }} />
          </SocialIcon>
          <SocialIcon>
            <FaLinkedin style={{ height: "25px", width: "25px" }} />
          </SocialIcon>
          <SocialIcon>
            <FaTwitter style={{ height: "25px", width: "25px" }} />
          </SocialIcon>
        </SocialIconList>
        <TextLink href="#">Terms and Conditions | Privacy and Policy</TextLink>
      </FooterWrapper>
    </FooterContainer>
  );
};

export default Footer;
