import React from "react";
import styled, { createGlobalStyle, css } from "styled-components";
import { CiUser, CiLock } from "react-icons/ci";
import { AiOutlineMail } from "react-icons/ai";
import { Link } from "react-router-dom";

const GlobalStyle = createGlobalStyle`
  html{
    height: 100%;
    overflow-y: hidden;
  }  
  body{
    font-family: Arial, Helvetica, sans-serif;
    background: linear-gradient(0deg, rgba(204,230,231,1) 0%, rgba(246,237,219,1) 100%);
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
  background-image: url("");
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
<<<<<<< HEAD
  
  

=======
>>>>>>> 202bf3c68092eda49984b678e5a9a82449744214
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
  color: Gray;
  opacity: 1;
`;
const StyledDiv = styled.div`
  display: flex;
  position: relative;
`;

const StyledIcon = styled.div`
<<<<<<< HEAD
position: absolute;
top:22px;
left: 10px;
display: flex;
justify-content: center;
align-items: center;
=======
  position: absolute;
  top: 22px;
  left: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
>>>>>>> 202bf3c68092eda49984b678e5a9a82449744214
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

const Register = () => {
<<<<<<< HEAD
    return (
        <>
            <GlobalStyle />
            <StyledFormWrapper>
                <StyledForm>
                
                    <StyledLoginForm>
                   <Image src="https://images.pexels.com/photos/157675/fashion-men-s-individuality-black-and-white-157675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"></Image>
                   <Login_1>

                        <StyledHeading variant="SignIn">
                           Sign Up
                        </StyledHeading>
                        <StyledText1 variant="SignIn">
                            Want to register with Shop Side..? Sign Up
                        </StyledText1>
                        <Link to="/register">
                        <StyledButton variant="SignIn">
                            Register
                        </StyledButton>

                        </Link>
                   </Login_1>
                    </StyledLoginForm>
                    <StyledRegisterForm>
                        <StyledHeading>
                            Create your account
                        </StyledHeading>
                        <StyledDiv>
                            <StyledIcon>
                                <CiUser />
                            </StyledIcon>
                           
                        </StyledDiv>

                        <StyledDiv>
                            <StyledIcon>
                                <AiOutlineMail />
                            </StyledIcon>
                            <StyledInput type='email' placeholder='Email'></StyledInput>
                        </StyledDiv>

                        <StyledDiv>
                            <StyledIcon>
                                <CiLock />
                            </StyledIcon>
                            <StyledInput type='password' placeholder='Password'></StyledInput>
                        </StyledDiv>
                        
                        <StyledButton>Login</StyledButton>


                    </StyledRegisterForm>
                </StyledForm>
            </StyledFormWrapper>
        </>
    )
}

export default Register
=======
  return (
    <>
      <GlobalStyle />
      <StyledFormWrapper>
        <StyledForm>
          <StyledLoginForm>
            <Image src="https://images.pexels.com/photos/157675/fashion-men-s-individuality-black-and-white-157675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"></Image>
            <Login_1>
              <StyledHeading variant="SignIn">Sign Up</StyledHeading>
              <StyledText1 variant="SignIn">
                Want to register with Shop Side..? Sign Up
              </StyledText1>
              <Link to="/register">
                <StyledButton variant="SignIn">Register</StyledButton>
              </Link>
            </Login_1>
          </StyledLoginForm>
          <StyledRegisterForm>
            <StyledHeading>Create your account</StyledHeading>
            <StyledDiv>
              <StyledIcon>
                <CiUser />
              </StyledIcon>
            </StyledDiv>

            <StyledDiv>
              <StyledIcon>
                <AiOutlineMail />
              </StyledIcon>
              <StyledInput type="email" placeholder="Email"></StyledInput>
            </StyledDiv>

            <StyledDiv>
              <StyledIcon>
                <CiLock />
              </StyledIcon>
              <StyledInput type="password" placeholder="Password"></StyledInput>
            </StyledDiv>

            <StyledButton>Login</StyledButton>
          </StyledRegisterForm>
        </StyledForm>
      </StyledFormWrapper>
    </>
  );
};

export default Register;
>>>>>>> 202bf3c68092eda49984b678e5a9a82449744214
