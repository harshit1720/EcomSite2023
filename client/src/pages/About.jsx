import React from "react";
import styled from "styled-components";
import img from "../images/aboutus.jpg";
import { Navbar } from "../components/Navbar";
import Announcement from "../components/Announcment";
import Footer from "../components/Footer";

const AboutSection = styled.section`
  background-color: #f2f2f2;
  padding: 50px 0;
  text-align: center;
`;

const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
`;

const LeftColumn = styled.div`
  flex: 1;
  margin-right: 40px;
`;

const RightColumn = styled.div`
  flex: 1;
  margin-left: 40px;
`;

const Title = styled.h2`
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #333333;
`;

const Subtitle = styled.h3`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #666666;
`;

const Description = styled.p`
  font-size: 18px;
  line-height: 1.5;
  margin-bottom: 30px;
  color: #333333;
`;

const Image = styled.img`
  max-width: 100%;
  height: auto;
  margin-bottom: 30px;
`;

function About() {
  return (
    <>
      <Announcement />
      <Navbar />
      <AboutSection>
        <Container>
          <LeftColumn>
            <Image src={img} alt="About Us" />
          </LeftColumn>
          <RightColumn>
            <Title>About Our Company</Title>
            <Subtitle>Who We Are</Subtitle>
            <Description>
              Welcome to ShopSide, your one-stop destination for all your
              shopping needs! We are an online retailer that specializes in
              selling a wide range of products, including clothing, electronics,
              home goods, beauty products, and much more.
            </Description>
            <Subtitle>Our Mission</Subtitle>
            <Description>
              Our mission is to provide our customers with a convenient and
              hassle-free shopping experience. We understand that time is
              valuable, and that's why we've made it our goal to offer a diverse
              range of high-quality products at affordable prices, all from the
              comfort of your own home.
            </Description>
          </RightColumn>
        </Container>
        <br />
        <Footer />
      </AboutSection>
    </>
  );
}

export default About;
