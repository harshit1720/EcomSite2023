import styled from "styled-components";

import Card from "./Card";
import { useEffect, useState } from "react";
import { publicRequest } from "../axios.js";
import { Link } from "react-router-dom";

const Container = styled.div`
  
  padding: 20px;
  display: flex;
justify-content: center;
  flex-wrap: wrap;
  
  margin-top: 30px;
  margin-bottom: 100px;
 
  
  align-item:center;
`;

const TitleDiv = styled.div`
border-top: 2px solid #DFA67B;
margin-top: 20px;
display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 100px;
  margin-bottom: 60px;
  
`
const Title = styled.h2`
  text-align: center;
  position: absolute;
  color: white;
  background: #DFA67B;
  width: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
 

`;


const Cards = () => {
  const [products, setProducts] = useState("");
  useEffect(() => {
    const fetchdata = async () => {
      const data = await publicRequest.get("/products/get");
      setProducts(data);
    };
    fetchdata();
  }, []);

  return (
    <>
      <TitleDiv>
      
      <Title>Best Seller</Title>

     

      </TitleDiv>
      <Container>
        
          {products &&
            products?.data.map((product) => (       //slice(0,8) error
              <Link
                to={`/product/${product._id}`}
                style={{
                  textDecoration: "none",
                  outline: "none",
                  color: "black",
                }}
              >
                <Card
                  id={product._id}
                  title={product.title}
                  imgURL={product.imgURL}
                  price={`Rs ${product.price}`}
                />
              </Link>
            ))}
        
      </Container>
    </>
  );
};

export default Cards;
