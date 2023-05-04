import React, { useEffect, useState } from "react";

import styled from "styled-components";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/Actions/userActions.js";
import Navbar from "../components/Navbar.jsx";

const LoginWrapper = styled.div`
  height: 70vh;
  margin: 50px;

  outline-offset: -9px;
  padding: 50px;
  display: grid;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  margin-top: 20px;

  h3 {
    text-align: center;
    font-size: 24px;
  }
`;
const FORM = styled.form`
  background: white;
  display: flex;
  padding: 40px 30px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  border: 1px solid gray;
  border-radius: 10px;

  h2 {
    padding-bottom: 20px;
    font-size: 24px;
    font-weight: 500;
    font-family: Poppins, sans-serif;
  }
`;

const Input = styled.input`
  padding: 8px;
  margin: 0.5rem;
  width: 250px;
  border-radius: 10px;
  border: 1px solid black;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.4);
  outline: none;
`;

const Button = styled.button`
  background-color: #000;
  color: white;
  border: 2px solid #000;
  border-radius: 10px;
  width: 260px;
  height: 36px;
  margin-top: 20px;
  margin-bottom: 20px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 300;
  font-family: Poppins, sans-serif;

  &:hover {
    background-color: white;
    color: black;
    box-shadow: 5px 5px 5px rgba(0, 0, 0, 0.9);
  }
`;

const CreateAccount = styled.div`
  font-size: 14px;

  text-align: center;
  font-family: Poppins, sans-serif;
`;

const Component = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const redirect = location.search ? location.search.split("=")[1] : "/";

  const userLogin = useSelector((state) => state.userLogin);
  const { error, loading, userInfo } = userLogin;

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, navigate, redirect]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(login(email, password));
  };

  return (
    <>
    <Navbar />
      <LoginWrapper>
        <h3>
          <span style={{ color: "#08a3f4" }}>Shop</span>Side
        </h3>

        {error}
        {loading}

        <FORM onSubmit={submitHandler}>
          <h2>Sign In</h2>
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button>Login</Button>
          <CreateAccount>
            <span style={{ color: "black" }}>New to ShopSide?</span>
            <br />
            <Link
              to={redirect ? `/register?redirect=${redirect}` : "/register"}
              style={{
                textDecoration: "none",
                color: "#08a3f4",
                FontFamily: "Poppins, sans-serif",
              }}
            >
              Create Account
            </Link>
          </CreateAccount>
        </FORM>
      </LoginWrapper>
    </>
  );
};

export default Component;
