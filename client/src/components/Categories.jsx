import React from "react";
import styled, { createGlobalStyle } from "styled-components";
import img from "../images/img-1.jpg";

const GlobalStyle = createGlobalStyle`
*{
    margin: 0;
    padding:0;
    box-sizing: border-box;
}
`;

const CategorySmallBox = styled.div`
  height: 200px;
  width: 200px;
  background-color: red;
  margin: 14px;
  border-radius: 13px;
  overflow-y: hidden;
  position: relative;
  &:hover {
    opacity: 0.8;
  }
`;

const CategoryLargeBox = styled.div`
  height: 200px;
  width: 100%;
  background-color: red;
  margin: 14px;
  border-radius: 13px;
  overflow-y: hidden;
  position: relative;
  &:hover {
    opacity: 0.8;
  }
`;

const CategoryContainer = styled.div`
  height: auto;
  display: flex;
  @media screen and (max-width: 1134px) {
    flex-direction: column;
  }
`;

const CategoryLeftConatiner = styled.div`
  width: 50%;
  display: flex;
  flex-direction: column;
  padding: 15px;
  padding-right: 0;
  @media screen and (max-width: 1134px) {
    width: 100%;
    padding: 15px;
  }
`;

const CategoryRightContainer = styled.div`
  width: 50%;
  display: flex;
  flex-direction: column;
  padding: 15px;
  padding-left: 0;
  @media screen and (max-width: 1134px) {
    width: 100%;
    padding: 15px;
  }
`;

const SmallContainer = styled.div`
  display: flex;
  justify-content: center;
  @media screen and (max-width: 440px) {
    flex-direction: column;
    align-items: center;
  }
`;

const LargeConatiner = styled.div`
  padding: 0 70px;
  display: flex;
  justify-content: center;
  @media screen and (min-width: 668px) and (max-width: 1134px) {
    padding: 0px 170px;
  }
`;

const BackgroundImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: relative;
  z-index: 1;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  opacity: 0.9;
`;

const StyledButton = styled.button`
  display: block;
  background-color: ${(props) => "props.bg-color"};
  color: ${(props) => "props.color"};
  font-size: 0.9rem;
  height: 40px;
  padding: 0 20px;
  border: 0;
  border-radius: 20px;
  box-sizing: border-box;
  cursor: pointer;
  position: absolute;
  top: 150px;
  z-index: 2;
  left: 95px;
`;

const StartText = styled.h4`
  color: white;
  position: absolute;
  z-index: 2;
  top: 45px;
  left: 80px;
`;
const MiddleText = styled.h2`
  color: white;
  position: absolute;
  z-index: 2;
  top: 65px;
  left: 80px;
`;
const LastText = styled.h1`
  opacity: 0.7;
  position: absolute;
  z-index: 2;
  top: 95px;
  left: 80px;
  text-transform: uppercase;
`;

const Categories = () => {
  return (
    <>
      <GlobalStyle />
      <CategoryContainer>
        <CategoryLeftConatiner>
          <SmallContainer>
            <CategorySmallBox>
              <StartText>Shop</StartText>
              <MiddleText>For</MiddleText>
              <LastText>Shoes</LastText>
              <BackgroundImage src={img} alt="" />
              <StyledButton bg-color="black" color="white">
                Explore
              </StyledButton>
            </CategorySmallBox>
            <CategorySmallBox>
              <StartText>Shop</StartText>
              <MiddleText>For</MiddleText>
              <LastText>Shoes</LastText>
              <BackgroundImage src={img} alt="" />
              <StyledButton bg-color="black" color="white">
                Explore
              </StyledButton>
            </CategorySmallBox>
          </SmallContainer>
          <LargeConatiner>
            <CategoryLargeBox>
              <StartText>Shop</StartText>
              <MiddleText>For</MiddleText>
              <LastText>Shoes</LastText>
              <BackgroundImage src={img} alt="" />
              <StyledButton bg-color="black" color="white">
                Explore
              </StyledButton>
            </CategoryLargeBox>
          </LargeConatiner>
        </CategoryLeftConatiner>
        <CategoryRightContainer>
          <LargeConatiner>
            <CategoryLargeBox>
              <StartText>Shop</StartText>
              <MiddleText>For</MiddleText>
              <LastText>Shoes</LastText>
              <BackgroundImage src={img} alt="" />
              <StyledButton bg-color="black" color="white">
                Explore
              </StyledButton>
            </CategoryLargeBox>
          </LargeConatiner>
          <SmallContainer>
            <CategorySmallBox>
              <StartText>Shop</StartText>
              <MiddleText>For</MiddleText>
              <LastText>Shoes</LastText>
              <BackgroundImage src={img} alt="" />
              <StyledButton bg-color="black" color="white">
                Explore
              </StyledButton>
            </CategorySmallBox>
            <CategorySmallBox>
              <StartText>Shop</StartText>
              <MiddleText>For</MiddleText>
              <LastText>Shoes</LastText>
              <BackgroundImage src={img} alt="" />
              <StyledButton bg-color="black" color="white">
                Explore
              </StyledButton>
            </CategorySmallBox>
          </SmallContainer>
        </CategoryRightContainer>
      </CategoryContainer>
    </>
  );
};

export default Categories;
