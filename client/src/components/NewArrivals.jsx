import styled from "styled-components";

import { Link } from "react-router-dom";
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 50px;
  margin-bottom: 50px;
  margin-top: 40px;
`;

const Wrapper = styled.div`
  height: 350px;
  width: 90%;
  display: flex;
`;

const Image = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: 60% 30%;
  border-radius : 30px;

`;
const ImageText = styled.p`
  border-radius : 5px;
  position: absolute;
  background: black;
  color: white;
  padding: 5px;
  font-size: 40px;
  object-position: 60% 30%;
  font-weight: 600;
  margin-left: 13%;
  margin-top: 4%;
`;
const ImageText2 = styled.p`
  position: absolute;

  font-size: 20px;

  font-weight: 600;
  margin-left: 5%;
  margin-top: 10%;
  letter-spacing: 1em;
`;
const Button = styled.button`
  border-radius : 5px;
  position: absolute;
  font-size: 20px;
  font-weight: 600;
  margin-left: 16%;
  margin-top: 14%;

  color: black;
  border: none;
  padding: 5px 8px 5px 8px;

  background-color: white;
  text-decoration: none;
  cursor: pointer;
  &:hover {
    background-color: black;
    color: white;
  }
`;

const NewArrivals = () => {
  return (
    <Container>
      <Wrapper>
        <ImageText>#newarrivals</ImageText>
        <ImageText2>Shop Latest Trends</ImageText2>
        <Link to="/products">
          <Button>Shop Now</Button>
        </Link>
        <Image src="https://img.freepik.com/free-photo/surprised-happy-girl-pointing-left-recommend-product-advertisement-make-okay-gesture_176420-20191.jpg?w=1060&t=st=1681712042~exp=1681712642~hmac=69d8a671d1167b625225aa4d85c68bbe92a17f6721dc77b9627f9de2f4c1d2ef"></Image>
      </Wrapper>
    </Container>
  );
};

export default NewArrivals;
