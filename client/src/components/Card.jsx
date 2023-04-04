import * as React from "react";
import Favorite from "@material-ui/icons/FavoriteBorderOutlined";
import styled from "styled-components";
import { popularProducts } from "../data";

const Container = styled.div`

 width: 300px;
 overflow: hidden;
 box-shadow: 0px 0px 15px -5px;
 border-radius: 5%;
  transition: 0.3s;
  animation: ease-in-out;
  margin-bottom: 50px;
  cursor: pointer;
  
 &:hover{
  transform: scale(1.1);
  box-shadow: 0px 0px 15px 0px;
 }
`;

const Image = styled.img`
        width:260px;
        padding: 20px;
      
        height:200px;
        
`;
const Card_body = styled.div`
      margin-right:1rem;
     padding:20px;
      margin-top: 0.5rem;
      
    
`;
const Title = styled.h2`
  margin-bottom: 5px;
  color: teal;
`;

const Descbody = styled.div`
 
`
const Desc = styled.p`
 
`;
const Price = styled.p`
    margin-top: 5px;
    margin-bottom: 10px;
`;
const Icon = styled.div`
  margin-top: 5px;
  display: flex;
  justify-content: space-between;
`

const Button = styled.button`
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


const Card = (props) => {
  return (
    <Container>
      <Image src={props.img} />

      <Card_body>
        <Title>{props.title}</Title>
        <Descbody>
        <Desc>{props.desc}</Desc>
        <Desc>{props.size}</Desc>

        </Descbody>
        <Price>{props.Price}</Price>
        
        <Icon>
        <Button>Add to Cart</Button>
          <Favorite />
        </Icon>
        </Card_body>
    </Container>
  );
};

export default Card;
