import React from "react";
import styled from "styled-components";
import { categories } from "../data";
import { mobile } from "../responsive";
import CategoryItem from "./CategoryItem";

const Container = styled.div`
  height: 60%;
  ${mobile({ padding: "0px", flexDirection: "column" })}
`;
const Wrapper = styled.div`
  display: flex;
  flexdirection: column;
  justify-content: center;
  height: 600px;
`;
const Card = styled.div`
  position: relative;
  width: 350px;
  height: 250px;

  background-color: #000;
  overflow: hidden;

  display: flex;

  &:hover .card_image {
    opacity: 0.5;
    transform: scale(1);
  }

  &:hover .card_body::before {
    opacity: 1;
    transform: scale(1);
  }

  &:hover .card_description {
    opacity: 1;
    transform: translate(0);
  }
`;
const Women_card = styled.div`
  position: relative;
  width: 100%;
  height: 350px;

  background-color: #000;
  overflow: hidden;
  cursor: pointer;
  display: flex;

  &:hover .card_image {
    opacity: 0.5;
    transform: scale(1);
  }

  &:hover .card_body::before {
    opacity: 1;
    transform: scale(1);
  }

  &:hover .card_description {
    opacity: 1;
    transform: translate(0);
  }
`;

const Card_men = styled.div`
  display: flex;
  height: 100%;
  width: 700px;
  cursor: pointer;
  &:hover .card_image {
    opacity: 0.5;
    transform: scale(1);
  }

  &:hover .card_body::before {
    opacity: 1;
    transform: scale(1);
  }

  &:hover .card_description {
    opacity: 1;
    transform: translate(0);
  }
`;
const Card_innermen = styled.div`
  position: relative;
  width: 100%;
  height: 100%;

  background-color: #000;
  overflow: hidden;

  display: flex;
`;

const Image = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
  transform: scale(1.15);
  transition: opacity 0.25s, transform 0.35s;
`;
const Image_women = styled.img`
  width: 100%;
  object-fit: cover;
  transform: scale(1.15);
  transition: opacity 0.25s, transform 0.35s;
`;

const CardBody = styled.div`
  position: absolute;
  inset: 0;
  padding: 50px;
  color: #fff;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 15px;
  justify-content: center;

  &::before {
    content: "";
    position: absolute;
    inset: 20px;
    border: 2px solid #fff;
    opacity: 0;
    transform: scale(1.2);
    transition: opacity 0.25s, transform 0.25s;
  }
`;

const CardTitle = styled.h2`
  letter-spacing: 5px;
  text-align: center;
  text-shadow: 1px 1px 10px rgba(0, 0, 0, 0.5);
`;

const CardDescription = styled.p`
  font-size: 20px;
  opacity: 0;
  transform: translateX(-25px);
  transition: opacity 0.25s, transform 0.25s;
`;

const TwoCards = styled.div`
  display: flex;
`;
const ThreeCards = styled.div`
  width: 700px;
`;
const Categories = () => {
  return (
    <>
      <Container>
        <Wrapper>
          <Card_men>
            <Card_innermen>
              <Image
                src="https://images.pexels.com/photos/6616676/pexels-photo-6616676.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt=""
                className="card_image"
              />
              <CardBody>
                <CardTitle className="card_title">Men Categories</CardTitle>
                <CardDescription className="card_description">Fashion For Men</CardDescription>
              </CardBody>
            </Card_innermen>
          </Card_men>
          <ThreeCards>
            <TwoCards>
              <Card style={{ cursor: "pointer" }}>
                <Image
                  src="https://images.pexels.com/photos/62689/pexels-photo-62689.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt=""
                  className="card_image"
                />
                <CardBody>
                  <CardTitle className="card_title">Accessories</CardTitle>
                  <CardDescription  className="card_description">For Men and Women</CardDescription>
                </CardBody>
              </Card>

              <Card style={{ cursor: "pointer" }}>
                <Image
                  src="https://images.pexels.com/photos/609771/pexels-photo-609771.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt=""
                  className="card_image"
                />
                <CardBody>
                  <CardTitle className="card_title">Shoes Categories</CardTitle>
                  <CardDescription className="card_description">Shoes</CardDescription>
                </CardBody>
              </Card>
            </TwoCards>

            <Women_card>
<<<<<<< HEAD
                <Image_women
                  src="https://images.pexels.com/photos/2043590/pexels-photo-2043590.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt=""
                  className="card_image"
                />
                <CardBody>
                  <CardTitle className="card_title">Women Categories</CardTitle>
                  <CardDescription className="card_description">Fashion For Women</CardDescription>
                </CardBody>
              
=======
              <Image_women
                src="https://images.pexels.com/photos/2043590/pexels-photo-2043590.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt=""
                className="card_image"
              />
              <CardBody>
                <CardTitle>Women Categories</CardTitle>
                <CardDescription>Fashion For Women</CardDescription>
              </CardBody>
>>>>>>> ce4fa0ede7f2d9a3be3407761decd049a466b65d
            </Women_card>
          </ThreeCards>
        </Wrapper>
      </Container>
    </>
  );
};

export default Categories;
