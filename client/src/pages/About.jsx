import React, { useState } from "react";
import styled from "styled-components";
import logo from "../images/logo.png";
import Navbar from "../components/Navbar";
import Footer from "./../components/Footer";

const Container = styled.div``;
const StyledAbout = styled.div`
  height: 600px;
  width: 100%;
  background-color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(45deg, black, transparent);
  @media screen and (max-width: 768px) {
    padding: 2rem 0rem 1rem;
  }
`;
const StyledAboutImage = styled.img`
  height: 400px;
  width: 100%;
  object-fit: contain;
  @media screen and (max-width: 768px) {
    height: 300px;
  }
`;

const StyledTabs = styled.div`
  display: flex;
  gap: 10px;
  margin: 5px;
  @media screen and (max-width: 768px) {
    padding-top: 3rem;
    justify-content: center;
  }
`;

const StyledSingleTab = styled.div`
  background-color: ${(props) =>
    props.variant === "active" ? "#18dcff" : "white"};
  padding: 10px 16px;
  cursor: pointer;
  color: #3c3c3c;
  font-size: 14px;
  font-weight: 600;
  position: relative;
  &:before {
    content: "";
    ${(props) =>
      props.variant === "active"
        ? `
  position: absolute;
  bottom: -4px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 5px 5px 0 5px;
  border-color: #18dcff transparent transparent transparent;
`
        : " "}
  }
`;

const StyledColumns = styled.div`
  width: 40%;
  @media screen and (max-width: 768px) {
    width: 100%;
  }
`;
const StyledRows = styled.div`
  display: flex;
  justify-content: center;
  @media screen and (max-width: 768px) {
    flex-direction: column;
  }
`;
const StyledContent = styled.div`
  padding: 8px;
  margin: 10px;
  font-size: 18px;
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
  color: white;
  @media screen and (max-width: 768px) {
    text-align: center;
    padding: 1.5rem;
  }
`;
const StyledHeading = styled.h2`
  font-weight: 700;
`;

const About = () => {
  const [toggleTab, setToggleTab] = useState(1);
  const toggleState = (index) => {
    setToggleTab(index);
  };
  return (
    <Container>
      <Navbar />
      <StyledAbout>
        <StyledRows>
          <StyledColumns>
            <StyledAboutImage src={logo} alt="About" />
          </StyledColumns>
          <StyledColumns>
            <StyledTabs>
              <StyledSingleTab
                onClick={() => toggleState(1)}
                variant={toggleTab === 1 ? "active" : ""}
              >
                About
              </StyledSingleTab>
              <StyledSingleTab
                onClick={() => toggleState(2)}
                variant={toggleTab === 2 ? "active" : ""}
              >
                What We Do
              </StyledSingleTab>
              <StyledSingleTab
                onClick={() => toggleState(3)}
                variant={toggleTab === 3 ? "active" : ""}
              >
                Experience
              </StyledSingleTab>
            </StyledTabs>
            {toggleTab === 1 && (
              <StyledContent>
                <StyledHeading>Our Story</StyledHeading>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets
                containing Lorem Ipsum passages, and more recently with desktop
                publishing software like Aldus PageMaker including versions of
                Lorem Ipsum.{" "}
              </StyledContent>
            )}
            {toggleTab === 2 && (
              <StyledContent>
                <StyledHeading>What We Do</StyledHeading>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets
                containing Lorem Ipsum passages, and more recently with desktop
                publishing software like Aldus PageMaker including versions of
                Lorem Ipsum.{" "}
              </StyledContent>
            )}
            {toggleTab === 3 && (
              <StyledContent>
                <StyledHeading>Experience</StyledHeading>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets
                containing Lorem Ipsum passages, and more recently with desktop
                publishing software like Aldus PageMaker including versions of
                Lorem Ipsum.{" "}
              </StyledContent>
            )}
          </StyledColumns>
        </StyledRows>
      </StyledAbout>
      <Footer />
    </Container>
  );
};

export default About;
