import React from 'react'
import styled, { createGlobalStyle, css } from 'styled-components'
import { CiUser, CiLock } from 'react-icons/ci'
import { AiOutlineMail } from 'react-icons/ai'

const GlobalStyle = createGlobalStyle`
*{
    margin: 0;
    padding:0;
    box-sizing: border-box;
}
`;

const sharedStyles = css`
    background-color: #eee;
    height: 30px;
    margin:10px 0 10px 0;
    padding: 20px 34px;
    border-radius:5px;
    border: 1px solid #727272;
    box-sizing: border-box;
    font-size: 1rem;
`;

const ProfileWrapper = styled.div`
    height: 100vh;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
`;

const ProfileContainer = styled.div`
    height: 500px;
    max-width: 700px;
    width: 700px;
    border-radius: 15px;
    overflow-y: hidden;
    display: grid;
    grid-template-columns: repeat(2,1fr);
    margin: 1rem;
    background: linear-gradient(#eee,white);
    border: 1px solid #c3bebe;
    box-shadow:rgba(0, 0, 0, 0.35) 0px 5px 15px;
    @media screen and (max-width: 495px){
    flex-direction: column;
    display: flex;
    overflow-y: auto;
    }
`;

const LeftContainer = styled.div`
    position: relative;
    border-right: 1px solid #c3bebe;
`;

const RightContainer = styled.div`
   display: flex;
   flex-direction: column;
   gap: 1rem;
   padding: 1rem;
`;

const StyledInput = styled.input`
    display: block;
    width: 100%;
    ${sharedStyles};
`;

const StyledButton = styled.button`
    display: block;
    background-color: #141414;
    color: #fff;
    font-size: 0.9rem;
    height: 40px;
    padding: 0 20px;
    border: 0;
    border-radius: 5px;
    box-sizing: border-box;
    cursor: pointer;
`;

const ProfilePhoto = styled.img`
    height: 100px;
    width: 100px;
    border-radius: 50%;
    margin: 1rem;
    object-fit: contain;
    position: absolute;
    top: 1rem;
    left: 0;
    border: 1px solid black;
    @media screen and (max-width: 495px){
    margin-left: 35%;
    }
    @media screen and (max-width: 280px){
    margin-left: 25%;
    }
`;

const CoverPhoto = styled.img`
   height : 100px;
   width: 100%;
   object-fit: cover;
  
`;

const StyledName = styled.div`
    margin-top: 2rem;
    text-align: center;
    font-size: 1.5rem;
`;

const StyledHeading = styled.h2`
    text-align : center;
    margin: 1rem;
`;

const StyledDiv = styled.div`
    display: flex ;
    position: relative;
`;

const StyledIcon = styled.div`
    position: absolute;
    top:22px;
    left: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
`;

const Profile = () => {
    return (
        <>
            <GlobalStyle />
            <ProfileWrapper>
                <ProfileContainer>
                    <LeftContainer>
                        <CoverPhoto src="shoes_images/shoe_1.jpg" />
                        <ProfilePhoto src='shoes_images/shoe_1.jpg' />
                        <StyledName>User Name</StyledName>
                    </LeftContainer>
                    <RightContainer>
                        <StyledHeading>
                            User Details
                        </StyledHeading>
                        <StyledDiv>
                            <StyledIcon>
                                <CiUser />
                            </StyledIcon>
                            <StyledInput placeholder='UserName'></StyledInput>
                        </StyledDiv>
                        <StyledDiv>
                            <StyledIcon>
                                <AiOutlineMail />
                            </StyledIcon>
                            <StyledInput placeholder='Email'></StyledInput>
                        </StyledDiv>
                        <StyledDiv>
                            <StyledIcon>
                                <CiLock />
                            </StyledIcon>
                            <StyledInput placeholder='Password'></StyledInput>
                        </StyledDiv>
                        <StyledDiv>
                            <StyledIcon>
                                <CiLock />
                            </StyledIcon>
                            <StyledInput placeholder='Confirm Password'></StyledInput>
                        </StyledDiv>
                        <StyledButton>Update Profile</StyledButton>
                    </RightContainer>
                </ProfileContainer>
            </ProfileWrapper>
        </>
    )
}

export default Profile