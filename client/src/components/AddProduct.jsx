import { publicRequest } from "../axios.js";
import React, { useState } from "react";
import styled from "styled-components";

const Container = styled.div`
  width: 100vw;
  height: 100vh;
  background: linear-gradient(
      rgba(255, 255, 255, 0.5),
      rgba(255, 255, 255, 0.5)
    ),
    url("https://img.freepik.com/free-photo/fashion-portrait-handsome-young-man-white-shirt-looking-sideways-poses-wall-with-contrast-shadows_186202-7928.jpg?w=996&t=st=1679640993~exp=1679641593~hmac=8fc253d1907eaf78976dd687f137090253cde4d6223964c44b1ffe4cde932262")
      center;
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Wrapper = styled.div`
  width: 25%;
  padding: 20px;
  background-color: white;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 300;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const Input = styled.input`
  flex: 1;
  min-width: 40%;
  margin: 10px 0;
  padding: 10px;
`;

const Button = styled.button`
  width: 40%;
  border: none;
  padding: 15px 20px;
  background-color: teal;
  color: white;
  cursor: pointer;
  margin-bottom: 10px;
`;

const Link = styled.a`
  margin: 5px 0px;
  font-size: 12px;
  text-decoration: underline;
  cursor: pointer;
`;

const AddProduct = () => {
  const [title, setTitle] = useState("");
  const [imgURL, setImgURL] = useState("");
  const [price, setPrice] = useState(0);
  const [desc, setDesc] = useState("");
  const [cat, setCat] = useState("");

  const addproduct = (e) => {
    e.preventDefault(); //refresh

    publicRequest
      .post("/products/add", { title, imgURL, price, desc, cat })
      .then(() => {
        setTitle("");
        setImgURL("");
        setPrice(0);
        setDesc("");
        setCat("");
      })
      .catch((err) => console.log(err));
  };
  return (
    <Container>
      <Wrapper>
        <Title>AddProduct</Title>
        <Form>
          <Input
            type="text"
            placeholder="Title"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
          />
          <Input
            type="text"
            placeholder="ImgURL"
            onChange={(e) => setImgURL(e.target.value)}
            value={imgURL}
          />
          <Input
            type="number"
            placeholder="Price"
            onChange={(e) => setPrice(e.target.value)}
            value={price}
          />
          <Input
            type="text"
            placeholder="Description"
            onChange={(e) => setDesc(e.target.value)}
            value={desc}
          />
          <Input
            type="text"
            placeholder="catgeory"
            onChange={(e) => setCat(e.target.value)}
            value={cat}
          />

          <Button onClick={addproduct}>Add Product</Button>
        </Form>
      </Wrapper>
    </Container>
  );
};

export default AddProduct;
