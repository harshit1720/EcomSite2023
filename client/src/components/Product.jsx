import styled from "styled-components";
import { Link } from "react-router-dom";

const CardContainer = styled.div``;
const Container = styled.div``;
const StyledCard = styled.div`
  -webkit-box-shadow: 0px 0px 8px -1px rgba(162, 154, 154, 0.7);
  width: 250px;
  height: 370px;
  display: flex;
  flex-direction: column;
  margin: 1rem;
  border-radius: 0%;
  cursor: pointer;

  :hover {
    scale: 1.05;
  }
`;

const StyledImage = styled.img`
  height: 240px;
  margin: 5px;
  object-fit: contain;
`;

const StyledHeading = styled.h2`
  padding-left: 30px;
  padding-right: 30px;
  height: 20px;
  font-size: 0.9rem;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #dfa67b;
`;

const StyledText = styled.p`
  color: #dfa67b;
  text-align: center;
  height: 20px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 5px;
  margin-top: 10px;
  font-weight: 700;
`;

const StyledRating = styled.div`
  margin: 5px;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const StyledButton = styled.button`
  height: 40px;
  font-weight: bold;
  background-color: #dfa67b;
  border: 0;
  cursor: pointer;
  color: white;
  :hover {
    background: #ffacac;
  }
`;


const Product = ({ item }) => {
  return (
    <Container>
      
      <CardContainer>
      <Link to={`/product/${item._id}`}>

        <StyledCard>
          <StyledImage src={item.image} alt="Shoes" />

          <StyledHeading>{item.name}</StyledHeading>

          <StyledText>{item.price}</StyledText>
          <StyledRating></StyledRating>
          <StyledButton>ADD TO CART</StyledButton>
        </StyledCard>
      </Link>
      </CardContainer>
      
    </Container>
    
  );
};

export default Product;
