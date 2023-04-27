import styled from "styled-components";
import { Link } from "react-router-dom";

const CardContainer = styled.div`
  width: 340px;
  height: 500px;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  background-color: #f3f3f3;
  overflow: hidden;
  transition: transform 0.3s ease-in-out;
  margin-bottom: 20px;
  &:hover {
    transform: translateY(-10px);
  }
`;

const StyledImage = styled.img`
  height: 320px;
  width: 100%;
  object-fit: contain;
`;

const StyledHeading = styled.h2`
  margin-top: 20px;
  margin-bottom: 5px;
  font-size: 1.5rem;
  text-align: center;
  color: #0f0f0f;
`;

const StyledText = styled.p`
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 1.2rem;
  font-weight: bold;
  text-align: center;
  color: #df9f63;
`;

const StyledButton = styled.button`
  height: 50px;
  width: 100%;
  font-size: 1.2rem;
  font-weight: bold;
  background-color: #5C7AEA;
  border: none;
  cursor: pointer;
  color: #fff;

  &:hover {
    background-color: #f3867a;
  }
`;

const Container = styled.div``
const StyledCard = styled.div`

`

const Product = ({ item }) => {
  return (
    <Container>
      
      <CardContainer>
      <Link to={`/product/${item._id}`}>

        <StyledCard>
          <StyledImage src={item.image} alt="Shoes" />
          

          <StyledHeading>{item.name}</StyledHeading>

          <StyledText>₹ {item.price}</StyledText>
          <StyledButton>ADD TO CART</StyledButton>
        </StyledCard>
      </Link>
      </CardContainer>
      
    </Container>
    
  );
};

export default Product;
