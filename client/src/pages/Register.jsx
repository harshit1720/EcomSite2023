import React, { useState } from "react";
import styled, { createGlobalStyle, css } from "styled-components";
import { CiUser, CiLock } from "react-icons/ci";
import { AiOutlineMail } from "react-icons/ai";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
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
  margin: 10px 0;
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
  background-color: #d2daff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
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
  background: #5c7aea;
  color: white;
  font-weight: bold;
  font-size: 0.9rem;
  height: 40px;
  margin-top: 10px;
  padding: 0 20px;
  border: none;
  border-radius: 5px;
  box-sizing: border-box;
  cursor: pointer;
`;

const StyledText = styled.p`
  width: 400px;
  font-size: ${(props) => (props.variant === "SignIn" ? "0.9rem" : "0.79rem")};
  color: ${(props) => (props.variant === "SignIn" ? "white" : "black")};
  text-align: ${(props) => (props.variant === "SignIn" ? "Center" : "")};
`;

const StyledHeading = styled.h2`
  color: ${(props) => (props.variant === "SignIn" ? "white" : "#42c142")};
  margin: 0 0 10px 0;
  color: #5c7aea;
  opacity: 1;
`;
const StyledHeading1 = styled.h2`
  font-size: 30px;
  margin: 0 0 10px 0;
  color: #5c7aea;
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
const Image = styled.img`
  position: relative;
  width: 100%;
  filter: blur(1px);
  -webkit-filter: blur(1px);
  padding-left: 10px;
`;
const Login_1 = styled.div`
  position: absolute;
  display: column;
  align-item: center;
  justify-content: center;
`;
const CircleDiv = styled.div`
  position: absolute;
  background-color: #b1b2ff;
  width: 630px;
  height: 630px;
  border-radius: 50%;
  bottom: -300px;
  right: -10px;
  z-index: -1;
`;
const CircleDiv2 = styled.div`
  position: absolute;
  background-color: #aac4ff;
  width: 800px;
  height: 800px;
  border-radius: 50%;
  top: -100px;
  left: -200px;

  z-index: -1;
`;
const StyledButton2 = styled.button`
  border: none;
  background: transparent;
  margin-top: 20px;
  text-decoration: underline;
  font-size: 18px;
  font-weight: 800;
  cursor: pointer;
  color: #5c7aea;

  &:disabled {
    color: green;
    cursor: not-allowed;
  }
`;
const Register = () => {
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await axios.post(
        "http://localhost:8000/api/auth/register",
        userData
      );
      console.log(response.data); // log the response data for debugging
      setIsSubmitting(false);
      alert("Registration successful!");
      window.location.reload();
      navigate("/");
    } catch (error) {
      setIsSubmitting(false);
      setErrorMessage("Something went wrong. Please try again.");
    }
  };
  return (
    <>
      <GlobalStyle />
      <CircleDiv></CircleDiv>
      <CircleDiv2></CircleDiv2>
      <StyledFormWrapper>
        <StyledForm>
          <StyledLoginForm>
            <Login_1>
              <StyledHeading1 variant="SignIn">Welcome Back!</StyledHeading1>
              <StyledText1 variant="SignIn">
                To keep connected with us please login with your personal info.
              </StyledText1>
              <Link to="/login">
                <StyledButton variant="SignIn">Sign In</StyledButton>
              </Link>
              <Link to="/">
                <StyledButton2 variant="SignIn">Home</StyledButton2>
              </Link>
            </Login_1>
          </StyledLoginForm>
          <StyledRegisterForm>
            <StyledHeading>Create your account</StyledHeading>
            <StyledDiv>
              <StyledIcon>
                <CiUser />
              </StyledIcon>
              <StyledInput
                type="text"
                name="username"
                placeholder="username"
                onChange={(e) =>
                  setUserData({ ...userData, username: e.target.value })}
              ></StyledInput>
            </StyledDiv>

            <StyledDiv>
              <StyledIcon>
                <AiOutlineMail />
              </StyledIcon>
              <StyledInput type="email"
                name="email"
                placeholder="Email"
                value={userData.email}
                onChange={(e) =>
                  setUserData({ ...userData, email: e.target.value })
                }></StyledInput>
            </StyledDiv>

            <StyledDiv>
              <StyledIcon>
                <CiLock />
              </StyledIcon>
              <StyledInput type="password"
                name="password"
                placeholder="Password"
                value={userData.password}
                onChange={(e) =>
                  setUserData({ ...userData, password: e.target.value })
                }></StyledInput>
            </StyledDiv>
            <StyledText>
              By creating an account, I consent to the processing of my personal
              data in accordance with the <b>PRIVACY POLICY</b>
            </StyledText>
            <StyledButton onClick={handleSubmit} disabled={isSubmitting}>Register</StyledButton>
            {errorMessage && <p>{errorMessage}</p>}
          </StyledRegisterForm>
        </StyledForm>
      </StyledFormWrapper>
    </>
  );
};

export default Register;
