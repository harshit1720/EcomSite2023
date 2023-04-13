import * as React from "react";
import styled, { createGlobalStyle } from "styled-components";

const CardContainer = styled.div``;
const StyledCard = styled.div`
  -webkit-box-shadow: 0px 0px 8px -1px rgba(162, 154, 154, 0.7);
  width: 250px;
  height: 370px;
  display: flex;
  flex-direction: column;
  margin: 1rem;
  border-radius: 0%;
  cursor: pointer;

  :hover {
    scale: 1.05;
  }
`;

const StyledImage = styled.img`
  height: 240px;
  margin: 5px;
  object-fit: contain;
`;

const StyledHeading = styled.h2`
  height: 20px;
  font-size: 0.9rem;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const StyledText = styled.p`
  color: black;
  text-align: center;
  height: 20px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 5px;
`;

const StyledRating = styled.div`
  margin: 5px;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const StyledButton = styled.button`
<<<<<<< HEAD
    height: 40px;
    font-weight:bold;
    background-color: gray;
    border: 0;
    cursor: pointer;
    color: white;
    :hover{
        background-color:#00d200;
    }
=======
  height: 40px;
  font-weight: bold;
  background-color: gray;
  border: 0;
  cursor: pointer;
  color: white;
  :hover {
    background: linear-gradient(90deg, #4776e6 0%, #e954e2 75%);
  }
>>>>>>> eb74c0453b90dc0eff1da89e2f7ba7ebefe052ef
`;

const Card = (props) => {
  return (
    <>
      <CardContainer>
        <StyledCard>
          <StyledImage src={props.imgURL} alt="Shoes" />

          <StyledHeading>{props.title}</StyledHeading>

          <StyledText>{props.price}</StyledText>
          <StyledRating></StyledRating>
          <StyledButton>ADD TO CART</StyledButton>
        </StyledCard>
      </CardContainer>
    </>
  );
};

export default Card;
