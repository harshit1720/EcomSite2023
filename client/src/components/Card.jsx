import * as React from "react";
import Favorite from "@material-ui/icons/FavoriteBorderOutlined";
import styled from "styled-components";
<<<<<<< HEAD
import { popularProducts } from "../data";
import { Link } from "react-router-dom";

const Container = styled.div`

 width: 380px;
 
 overflow: hidden;
 box-shadow: 0px 0px 15px -5px;
 border-radius: 5%;
=======

const Container = styled.div`
  width: 300px;
  overflow: hidden;
  box-shadow: 0px 0px 15px -5px;
  border-radius: 5%;
>>>>>>> b198bb7167cfc04283e5489649ddabb3b67b7bd1
  transition: 0.3s;
  animation: ease-in-out;
  margin-bottom: 50px;
  cursor: pointer;
<<<<<<< HEAD
  
 &:hover{
  transform: scale(1.1);
  box-shadow: 0px 0px 15px 0px;
  
 }
=======

  &:hover {
    transform: scale(1.1);
    box-shadow: 0px 0px 15px 0px;
  }
>>>>>>> b198bb7167cfc04283e5489649ddabb3b67b7bd1
`;

const ImageDiv = styled.div`
  width: 300px;
  height:300px
`
const Image = styled.img`
<<<<<<< HEAD
        width:100%;
        
      
        height:100%;
        
`;
const Card_body = styled.div`
      margin-right:1rem;
     padding:20px;
      margin-top: 0.5rem;
      cursor: pointer;
      
    
`;
const Title = styled.h5`
=======
  width: 260px;
  padding: 20px;

  height: 200px;
`;
const Card_body = styled.div`
  margin-right: 2rem;
  padding: 20px;
  margin-top: 0.5rem;
`;
const Title = styled.h3`
>>>>>>> b198bb7167cfc04283e5489649ddabb3b67b7bd1
  margin-bottom: 5px;
  color: teal;
`;

<<<<<<< HEAD
const Descbody = styled.div`
 margin-top: 30px;
`
const Desc = styled.p`
 
`;
const Price = styled.p`
    margin-top: 5px;
    margin-bottom: 10px;
    
=======
const Descbody = styled.div``;
const Desc = styled.p``;
const Price = styled.p`
  margin-top: 5px;
  margin-bottom: 10px;
>>>>>>> b198bb7167cfc04283e5489649ddabb3b67b7bd1
`;
const Icon = styled.div`
  margin-top: 5px;
  display: flex;
  justify-content: space-between;
`;

const Button = styled.button`
<<<<<<< HEAD
    background-color: teal;
    border: none;
    color: white;
    border-radius : 5px;
    cursor: pointer;
    

    &:hover{
      background-color: white;
      color: teal;
      border: 1px solid teal;
    }
`
=======
  background-color: teal;
  border: none;
  color: white;
  border-radius: 5px;
  cursor: pointer;
>>>>>>> b198bb7167cfc04283e5489649ddabb3b67b7bd1

  &:hover {
    background-color: white;
    color: teal;
    border: 1px solid teal;
  }
`;

const Card = (props) => {
  return (
    <Container>
    

      <Card_body>
<<<<<<< HEAD
      <ImageDiv>
      <Image src={props.imgURL} alt=""/>

      </ImageDiv>
        
      <Descbody>
      <Title>{props.title}</Title>
        
        <Price>{props.price}</Price>
        
=======
        <Title>{props.title}</Title>
        <Descbody>
          <Desc>{props.desc}</Desc>
          <Desc>{props.size}</Desc>
        </Descbody>
        <Price>{props.Price}</Price>

>>>>>>> b198bb7167cfc04283e5489649ddabb3b67b7bd1
        <Icon>
          <Button>Add to Cart</Button>
          <Favorite />
        </Icon>
<<<<<<< HEAD

      </Descbody>
        
        </Card_body>
    
=======
      </Card_body>
>>>>>>> b198bb7167cfc04283e5489649ddabb3b67b7bd1
    </Container>
  );
};

export default Card;
