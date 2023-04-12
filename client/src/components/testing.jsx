import React from 'react'
import Star from './Star';
import styled, { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
body{
    background-color: #ddd;
    display: flex;
}
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
`;

const StyledCard = styled.div`
   background-color: white;
   width:250px;
   height: 370px;
   display: flex;
   flex-direction: column;
   margin: 1rem;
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
    font-size: 1.2rem;
    text-align: center;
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
    height: 40px;
    font-weight:bold;
    background-color: #56fa56;
    border: 0;
    cursor: pointer;
    :hover{
        background-color:#00d200;
    }
`;



const testing = () => {
    return (
        <>
            <GlobalStyle />
            <StyledCard>
                <StyledImage src='https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80' alt='Shoes' />


                <StyledHeading >GARNIER</StyledHeading>

                <StyledText>Lorem ipsum dolor sit adipisicing elit.</StyledText>
                <StyledRating>
                    <Star stars={3.5} />
                </StyledRating>
                <StyledButton>ADD TO CART</StyledButton>
            </StyledCard>
        </>
    )
}

export default testing;