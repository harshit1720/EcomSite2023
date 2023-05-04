import styled from "styled-components";
import { Link } from "react-router-dom";

const CardContainer = styled.div`
  position: relative;
  width: 250px;
  height: 370px;
  background: #ffffff;
  /* border-radius: 20px; */
  overflow: hidden;
  border: 0.1px solid #e6e5e5;
  border-radius: 5px;
  box-sizing: border-box;
  margin-top: 40px;
  margin-left: 10px;
  margin-bottom: 5px;

  /* &:before {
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
  } */
`;

const ImgBox = styled.div`
  border-radius: 5px;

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
  color: rgb(153, 153, 153);
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 20px;
  font-family: "Mier book";
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 200px;
  text-align: center;
`;

const Price = styled.h2`
  font-size: 16px;
  color: black;
  font-weight: 400;
  letter-spacing: 1px;
  .small {
    font-size: 12px;
    color: rgb(35, 187, 117);
    font-weight: 600;
  }
`;

const Review = styled.div`
  width: 24%;
  display: flex;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  padding: 2px 0 2px 8px;

  margin-left: 1em;
  border-radius: 20px;
  border: 1px solid;
  background-color: rgb(35, 187, 117);

  cursor: pointer;
  color: white;
  i {
    padding: 5px 0 0 5px;
    font-size: 12px;
  }
`;
const Like = styled.div`
  margin: 5px 1em 0 0;
  font-size: 18px;
  cursor: pointer;
  &:hover {
    transform: scaleX(1.3);
  }
`;
const CardFooter = styled.div`
  justify-content: space-between;
  display: flex;
`;

const Image = styled.img`
  height: 200px;
  width: 200px;
  border-radius: 5px;
`;
const Text = styled.div`
  color: #797878;
  font-size: 12px;
  font-weight: 300;
  font-family: sans-serif;
  padding: 2px 5px 2px 5px;
  border-radius: 20px;
  background-color: #eeeaea;
  border: 2px solid #dfdfdf;
  letter-spacing: 1px;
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
                <span className="small"> (10% Off)</span>
              </Price>
              <Text>Free Delivery</Text>
            </ContentBox>
          </Link>
          <CardFooter>
            <Review>
              {item.rating}.0 <i className="fa fa-star" aria-hidden="true"></i>
            </Review>
            <Like>
              <i class="fa fa-heart-o" aria-hidden="true"></i>
            </Like>
          </CardFooter>
        </CardContainer>
      </Container>
    </>
  );
};

export default Product;
