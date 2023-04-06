import styled from "styled-components";
import { mobile } from "../responsive";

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
  ${mobile({ width: "75%" })}
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.9);
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 600;
  text-align: center;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const Input = styled.input`
  flex: 1;
  border: 0.5px solid lightgray;
  border-radius: 20px;
  min-width: 40%;
  margin: 10px 0;
  padding: 10px;

  &:hover {
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.8);
  }
`;

const Button = styled.button`
  width: 30%;
  border: none;
  padding: 15px 20px;
  background-color: teal;
  color: white;
  cursor: pointer;
  border-radius: 35px;
  margin-bottom: 10px;
  &:hover {
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.8);
  }
`;

const Link = styled.a`
  margin: 5px 0px;
  font-size: 12px;
  font-weight: bold;
  text-decoration: underline;
  cursor: pointer;
  color: black;
`;

const Login = () => {
  return (
    <Container>
      <Wrapper>
        <Title>SIGN IN</Title>
        <Form>
          <Input placeholder="Username" />
          <Input type="password" placeholder="Password" />
          <Button>LOGIN</Button>
          <Link>DO NOT YOU REMEMBER THE PASSWORD?</Link>
          <Link>CREATE A NEW ACCOUNT</Link>
        </Form>
      </Wrapper>
    </Container>
  );
};

export default Login;
