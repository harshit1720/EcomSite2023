import styled from "styled-components";
import { popularProducts } from "../data";
import Card from "./Card";


const Container = styled.div`
    padding: 20px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
`;

const Cards = () => {
  

  return (
    <Container>
     <Container>
      
     {popularProducts.map((item) => (
        <Card
         key={item.id} 
        img = {item.img}
        title={item.title}
        desc={item.desc}
        size={item.size}
        Price={item.price} />
      ))}
        
        

      
     
    </Container>
  </Container>
  );
};

export default Cards;