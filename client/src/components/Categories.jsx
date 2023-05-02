import React from 'react'
import styled, { createGlobalStyle } from 'styled-components'
import { Link } from 'react-router-dom';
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
    &:hover{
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
    &:hover{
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
        width:100%;
        padding:15px ;
    }
`;

const CategoryRightContainer = styled.div`
    width: 50%;
    display: flex;
    flex-direction: column;
    padding: 15px;
    padding-left: 0;
    @media screen and (max-width: 1134px) {
        width:100%;
        padding:15px ;
    }
`;


const SmallContainer = styled.div`
    display: flex;
    justify-content: center;
    @media screen and (max-width: 440px){
        flex-direction: column;
        align-items: center;
    }
`;

const LargeConatiner = styled.div`
    padding: 0 70px;
    display: flex;
    justify-content: center;
    @media screen and (min-width: 668px) and (max-width: 1134px){
        padding: 0px 170px;
    }
`;

const BackgroundImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: relative;
    z-index: 1;
    background-position: top;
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
    left: 30px;
`;

const StartText = styled.h4`
    color: white;
    position: absolute;
    z-index: 2;
    top: 45px;
    left: 30px;
`;
const MiddleText = styled.h2`
    color: white;
    position: absolute;
    z-index: 2;
    top: 65px;
    left: 30px;
`;
const LastText = styled.h1`
    position: absolute;
    z-index: 2;
    top: 95px;
    left: 30px;
    text-transform:uppercase;
    color: white;
`;

const Category = () => {
    return (
        <>
            <GlobalStyle />
            <CategoryContainer>
                <CategoryLeftConatiner>
                    <SmallContainer>
                        <CategorySmallBox>
                            <StartText>
                                Shop
                            </StartText>
                            <MiddleText>For</MiddleText>
                            <LastText>Shoes</LastText>
                            <BackgroundImage src="https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" />
                            <Link to="/products">

                            <StyledButton bg-color="black" color='white'>Explore</StyledButton>
                            </Link>
                        </CategorySmallBox>
                        <CategorySmallBox>
                            <StartText>
                                Shop
                            </StartText>
                            <MiddleText>For</MiddleText>
                            <LastText>Watches</LastText>
                            <BackgroundImage src="https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" />
                            <Link to="/products">

                            <StyledButton bg-color="black" color='white'>Explore</StyledButton>
                            </Link>
                        </CategorySmallBox>
                    </SmallContainer>
                    <LargeConatiner>
                        <CategoryLargeBox>
                            <StartText>
                                Shop
                            </StartText>
                            <MiddleText>For</MiddleText>
                            <LastText>Men</LastText>
                            <BackgroundImage src='https://images.pexels.com/photos/2709563/pexels-photo-2709563.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' />
                            <Link to="/products">

                            <StyledButton bg-color="black" color='white'>Explore</StyledButton>
                            </Link>
                        </CategoryLargeBox>
                    </LargeConatiner>

                </CategoryLeftConatiner>
                <CategoryRightContainer>
                    <LargeConatiner>
                        <CategoryLargeBox>
                            <StartText>
                                Shop
                            </StartText>
                            <MiddleText>For</MiddleText>
                            <LastText>Women</LastText>
                            <BackgroundImage src='https://images.pexels.com/photos/4132651/pexels-photo-4132651.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' />
                            <Link to="/products">

                            <StyledButton bg-color="black" color='white'>Explore</StyledButton>
                            </Link>
                        </CategoryLargeBox>
                    </LargeConatiner>
                    <SmallContainer>
                        <CategorySmallBox>
                            <StartText>
                                Shop
                            </StartText>
                            <MiddleText>For</MiddleText>
                            <LastText>Jewls</LastText>
                            <BackgroundImage src='https://images.pexels.com/photos/3266700/pexels-photo-3266700.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' />
                           <Link to="/products" >

                            <StyledButton bg-color="black" color='white'>Explore</StyledButton>
                           </Link>
                        </CategorySmallBox>
                        <CategorySmallBox>
                            <StartText>
                                Shop
                            </StartText>
                            <MiddleText>For</MiddleText>
                            <LastText>Shoes</LastText>
                            <BackgroundImage src='https://images.pexels.com/photos/949590/pexels-photo-949590.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' />
                            <Link to="/products">

                            <StyledButton bg-color="black" color='white'>Explore</StyledButton>
                            </Link>
                        </CategorySmallBox>
                    </SmallContainer>
                </CategoryRightContainer>


            </CategoryContainer>
        </>
    )
}

export default Category