import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import styled from "styled-components";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../redux/Actions/userActions.js";
const RegisterWrapper = styled.div`
  height: 70vh;
  margin: 50px;
  border: 6px solid #08a3f4;
  outline: 5px solid white;
  outline-offset: -9px;
  padding: 50px;
  display: grid;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  margin-top: 100px;
  background: linear-gradient(45deg, #08a3f4, #4ddd);
`;
const FORM = styled.form`
  background: white;
  display: flex;
  padding: 30px 30px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  border: 2px solid transparent;
  border-radius: 20px;
  box-shadow: 5px 5px 5px rgba(0, 0, 0, 0.9);
  h2 {
    padding-bottom: 20px;
    font-size: 24px;
    font-weight: 500;
    font-family: Poppins, sans-serif;
  }
`;

const Input = styled.input`
  padding: 10px;
  margin: 0.5rem;
  width: 250px;
  border-radius: 20px;
  border: 1px solid black;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.4);
  outline: none;
`;

const Button = styled.button`
  background-color: #000;
  color: white;
  border: 2px solid #000;
  width: 100px;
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
const LoginPage = styled.div`
  font-size: 16px;
  font-weight: 700;
  text-align: center;
  font-family: Poppins, sans-serif;
`;

export default function Component() {
  const location = useLocation();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const redirect = location.search ? location.search.split("=")[1] : "/";

  const userRegister = useSelector((state) => state.userRegister);
  const { error, loading, userInfo } = userRegister;

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, navigate, redirect]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(register(name, email, password));
  };

  return (
    <>
      <Navbar />
      <RegisterWrapper>
        {error}
        {loading}
        <FORM onSubmit={submitHandler}>
          <h2>Cretae Account</h2>
          <Input
            type="text"
            placeholder="Username"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            type="mail"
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

          <Button>Register</Button>
          <LoginPage>
            <span style={{ color: "black" }}>Login to ShopSide.</span>
            <br />
            <Link
              to={redirect ? `/login?redirect=${redirect}` : "/login"}
              style={{
                textDecoration: "none",
                color: "#08a3f4",
                FontFamily: "Poppins, sans-serif",
              }}
            >
              Login
            </Link>
          </LoginPage>
        </FORM>
      </RegisterWrapper>
    </>
  );
}
