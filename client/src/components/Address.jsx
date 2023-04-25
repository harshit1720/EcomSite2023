import React, { useState } from "react";

import styled from "styled-components";

import {Navbar} from "./Navbar"
import { Link } from "react-router-dom";

function Address() {


  return (
    <Container>
      <Navbar />
      <Main>
        <FormContainer>
          <InputContainer>
            <p>Full Name</p>
            <input
              
              type="text"
              placeholder="John Smith"
             
            />
          </InputContainer>
          <InputContainer>
            <p>Phone Number</p>
            <input
              type="text"
             
              
            />
          </InputContainer>
          <InputContainer>
            <p>Flat, House no. Building, Company</p>
            <input
              type="text"
            
             
            />
          </InputContainer>
          <InputContainer>
            <p>Area, Colony, Street</p>
            <input
              type="text"
           
            
            />
          </InputContainer>
          <InputContainer>
            <p>Landmark</p>
            <input
              type="text"
              
              
            />
          </InputContainer>
          <InputContainer>
            <p>Town/City</p>
            <input
              type="text"
            
            />
          </InputContainer>
          <InputContainer>
            <p>State/Province</p>
            <input
              type="text"
           
      
            />
          </InputContainer>
          <Bdiv>
          <Link to="/payment">
         <Button>proceesd for payment</Button>

          </Link>

          </Bdiv>
        </FormContainer>
      </Main>
    </Container>
  );
}
const Bdiv = styled.div`
border: 1px solid red;
display: flex;
align-item: center;
justify-content: space-between;
`
const Button = styled.button`

`
const Container = styled.div`
  width: 100%;
  height: fit-content;
  max-width: 1400px;
  margin: auto;
  background-color: rgb(234, 237, 237);
  position: relative;
`;

const Main = styled.div`
  padding: 15px;
`;

const FormContainer = styled.form`
  border: 1px solid lightgray;
  width: 55%;
  min-width: 400px;
  height: fit-content;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 15px;
  background-color: #fff;
  margin: auto;
  button {
    align-self: flex-start;
    height: 33px;
    width: 250px;
    margin-top: 20px;
    background-color: #ffa32a;
    border: none;
    outline: none;
    border-radius: 5px;
    cursor: pointer;
  }
`;

const InputContainer = styled.div`
  width: 100%;
  padding: 10px;
  p {
    font-size: 14px;
    font-weight: 600;
  }
  input {
    width: 95%;
    height: 33px;
    padding-left: 5px;
    border-radius: 5px;
    border: 1px solid lightgray;
    margin-top: 5px;
    &:hover {
      border: 1px solid orange;
    }
  }
`;
export default Address;