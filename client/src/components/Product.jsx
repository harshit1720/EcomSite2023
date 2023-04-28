import styled from "styled-components";
import { Link } from "react-router-dom";

const CardContainer = styled.div`
  position: relative;
  width: 250px;
  height: 350px;
  background: #191919;
  border-radius: 20px;
  overflow: hidden;
  margin-top: 40px;
  margin-left: 10px;
  margin-bottom: 40px;

  &:before {
    content: "";
    position: absolute;
    top: -50%;
    width: 100%;
    height: 100%;
    background: deepskyblue;
    transform: skewY(345deg);
    transition: 0.5s;
  }

  &:hover:before {
    top: -70%;
    transform: skewY(390deg);
  }

  &:after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    font-weight: 600;
    font-size: 6em;
    color: rgba(0, 0, 0, 0.1);
  }
`;

const ImgBox = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 20px;
  z-index: 0;
`;

const ContentBox = styled.div`
  position: relative;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  z-index: 0;
`;
const Container = styled.div`
  display: flex;
`;

const Title = styled.h3`
  font-size: 16px;
  color: white;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 200px;
  text-align: center;
`;

const Price = styled.h2`
  font-size: 16px;
  color: white;
  font-weight: 400;
  letter-spacing: 1px;
  .small {
    font-size: 16px;
  }
`;

const Buy = styled.button`
  margin-top: 10px;
  height: 32px;
  width: 100%;
  font-size: 16px;
  font-weight: 700;
  border-radius: 10px;
  cursor: pointer;
  color: white;
  background-color: #08a3f4;
  border: 2px solid #08a3f4;
  &:hover {
    background-color: white;
    color: black;
  }
`;

const Image = styled.img`
  height: 200px;
  width: 200px;
`;

const Product = ({ item }) => {
  return (
    <>
      <Container>
        <CardContainer>
          <Link to={`/product/${item._id}`} style={{ textDecoration: "none" }}>
            <ImgBox>
              <Image src={item.image} alt="mouse corsair" />
            </ImgBox>
            <ContentBox>
              <Title>{item.name}</Title>
              <Price>
                Rs
                {item.price}
                <span className="small">.00</span>
              </Price>
              <Buy>Add To Cart</Buy>
            </ContentBox>
          </Link>
        </CardContainer>
      </Container>
    </>
  );
};

export default Product;
