import * as React from "react";
import styled, { createGlobalStyle } from 'styled-components';


const CardContainer = styled.div`

`
const StyledCard = styled.div`
  -webkit-box-shadow: 0px 0px 8px -1px rgba(162,154,154,0.7);
   width:250px;
   height: 370px;
   display: flex;
   flex-direction: column;
   margin: 1rem;
   border-radius: 0%;
   cursor: pointer;
 
   :hover{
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

<<<<<<< HEAD
const StyledButton = styled.button`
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
const AddToCartButton = styled.button`
  padding: 5px;
  width: 140px;
  height: 35px;
  border-radius: 30px;
  margin-left: 1rem;
  background: linear-gradient(90deg, #4776e6 0%, #e954e2 75%);

  color: #fff;
  border: none;
  &:hover {
    background: black;
  }

  cursor: pointer;
>>>>>>> ce4fa0ede7f2d9a3be3407761decd049a466b65d
`;


const Card = (props) => {
     
  return (
    <>
        <CardContainer>

        <StyledCard>
            <StyledImage src={props.imgURL} alt='Shoes' />


            <StyledHeading >{props.title}</StyledHeading>

            <StyledText>{props.price}</StyledText>
            <StyledRating>
                
            </StyledRating>
            <StyledButton>ADD TO CART</StyledButton>
        </StyledCard>
        </CardContainer>
    </>
)
};

export default Card;
