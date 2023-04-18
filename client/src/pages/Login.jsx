import React, { useState } from "react";
import styled, { createGlobalStyle, css } from "styled-components";
import { CiUser, CiLock } from "react-icons/ci";
import { AiOutlineMail } from "react-icons/ai";
import { Link } from "react-router-dom";
import { login } from "../redux/apiCalls";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/Navbar"
const GlobalStyle = createGlobalStyle`
  html{
    height: 100%;
    overflow-y: hidden;
    overflow-x: hidden;
  }  
  body{
    font-family: Arial, Helvetica, sans-serif;
    
    height:100%;
    margin:0;
    color: black;
  }
`;
const sharedStyles = css`
  background-color: white;
  height: 30px;
  margin: 10px 0 10px 0;
  padding: 20px 34px;
  border-bottom: 1px solid #727272;
  box-sizing: border-box;
  font-size: 1rem;
  cursor: pointer;
`;
const StyledFormWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  padding: 10px;
`;

const StyledForm = styled.form`
  background-color: #fff;
  min-height: 500px;
  width: 100%;
  display: flex;
  max-width: 750px;
 
  overflow-y: hidden;
  border-radius: 10px;
  box-sizing: border-box;
  box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.4);
  label {
    display: block;
    font-weight: bold;
    text-align: left;
  }
`;

const StyledLoginForm = styled.div`
  position: relative;
  width: 40%;
  background-image: url("");
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #CDE990;
`;

const StyledRegisterForm = styled.form`
  background-color: #fff;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-width: 60%;
  padding: 30px;
  box-sizing: border-box;
  label {
    display: block;
    font-weight: bold;
    text-align: left;
  }
`;

const StyledInput = styled.input`
  display: block;
  width: 100%;
  border: none;
  ${sharedStyles};
`;

const StyledButton = styled.button`
  display: block;
  background: white;
  color: black;
  font-weight: bold;
  font-size: 0.9rem;
  height: 40px;
  margin-top: 10px;
  padding: 0 20px;
  border: 1px solid;

  border-radius: 5px;
  box-sizing: border-box;
  cursor: pointer;

  &:disabled{
    color: green;
    cursor: not-allowed;
  }
`;
const StyledButton2 = styled.button`
  border: none;
  background: transparent;
  margin-top: 20px;
  text-decoration: underline;
  font-size: 18px;
  font-weight: 800;
  cursor: pointer;
  color: #FFFFE8;
  
 
  

  &:disabled{
    color: green;
    cursor: not-allowed;
  }
`;

const StyledText = styled.p`
  width: 400px;
  font-size: ${(props) => (props.variant === "SignIn" ? "0.9rem" : "0.79rem")};
  color: ${(props) => (props.variant === "SignIn" ? "white" : "black")};
  text-align: ${(props) => (props.variant === "SignIn" ? "Center" : "")};
`;

const StyledHeading = styled.h2`
  font-size: 30px;
  margin: 0 0 10px 0;
  color: #FFFFE8;
  opacity: 1;
`;
const StyledHeading1 = styled.h2`
  font-size: 50px;
  margin: 0 0 10px 0;
  color: #FFFFE8;
  opacity: 1;
`;
const StyledHeading3 = styled.h2`
  font-size: 30px;
  margin: 0 0 10px 0;
  color: #AACB73;
  opacity: 1;
`;
const StyledDiv = styled.div`
  display: flex;
  position: relative;
`;

const StyledIcon = styled.div`
  position: absolute;
  top: 22px;
  left: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const StyledText1 = styled.p`
  width: 250px;
  position: relative;
  align-item: center;
  justify-content: center;
`;

const Login_1 = styled.div`
background-color: #CDE990;
  position: absolute;
  display: column;
  align-item: center;
  justify-content: center;
`;
const Error = styled.span`
color:red;
`
const CircleDiv = styled.div`
position: absolute;
background-color: #CCD5AE;
width: 630px;
height: 630px;
border-radius: 50%;
bottom: -300px;
left: 20px;
z-index: -1;
`
const CircleDiv2 = styled.div`
position: absolute;
background-color: #A4BC92;
width: 800px;
height: 800px;
border-radius: 50%;
top: -100px;
right: -200px;

z-index: -1;
`
const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const { isFetching, error } = useSelector((state) => state.user);

  const handleClick = (e) => {
    e.preventDefault();
    login(dispatch, { username, password });
  };
  
  return (
    <>
      <GlobalStyle />
      
      <CircleDiv>

      </CircleDiv>
      <CircleDiv2>

      </CircleDiv2>
      <StyledFormWrapper>
        <StyledForm>
          <StyledLoginForm>
            
            <Login_1>

              <StyledHeading1 variant="SignIn">New Here?</StyledHeading1>
              <StyledHeading variant="SignIn">Sign Up</StyledHeading>
              <StyledText1 variant="SignIn">
                Want to register with Shop Side..? Sign Up
              </StyledText1>
              <Link to="/register">
                <StyledButton variant="SignIn">Register</StyledButton>
              </Link>
              <Link to="/">
                <StyledButton2 variant="SignIn">Home</StyledButton2>
              </Link>
            </Login_1>
          </StyledLoginForm>
          <StyledRegisterForm>
            <StyledHeading3>Sign In</StyledHeading3>
            <StyledDiv>
              <StyledIcon>
                <CiUser />
              </StyledIcon>
            </StyledDiv>

            <StyledDiv>
              <StyledIcon>
                <AiOutlineMail />
              </StyledIcon>
              <StyledInput
                type="email"
                placeholder="Email"
                onChange={(e) => setUsername(e.target.value)}
              ></StyledInput>
            </StyledDiv>

            <StyledDiv>
              <StyledIcon>
                <CiLock />
              </StyledIcon>
              <StyledInput
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
              ></StyledInput>
            </StyledDiv>

            <StyledButton onClick={handleClick} disabled={isFetching}>Login</StyledButton>
            {error && <Error>Something went wrong...!</Error>}
          </StyledRegisterForm>
        </StyledForm>
      </StyledFormWrapper>
      
    </>
  );
};

export default Login;
