import Send from "@material-ui/icons/Send";
import styled from "styled-components";
import { mobile } from "../responsive";

const Container = styled.div`
  height: 200px;
  margin-top: 100px;
  margin-bottom: 150px;
 
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  
`;
const Wrapper = styled.div`
  height: 200px;
  width: 600px;
  background-color: #D8D8D8;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`;


const Desc = styled.div`
  font-size: 24px;
  font-weight: 300;
  margin-bottom: 20px;
  ${mobile({ textAlign: "center" })}
`;

const InputContainer = styled.div`
  width: 50%;
  height: 40px;
  background-color: white;
  display: flex;
  justify-content: space-between;
  border: 1px solid lightgray;
  ${mobile({ width: "80%" })}
`;

const Input = styled.input`
  border: none;
  flex: 8;
  padding-left: 20px;
`;

const Button = styled.button`
  flex: 1;
  border: none;
  background-color: #4D455D;
  color: white;
`;

const TitleDiv = styled.div`
width: 99%;
border: 2px solid #E49393;
margin-top: 20px;
display: flex;
  align-items: center;
  justify-content: center;
  
  
`
const Title = styled.h2`
  text-align: center;
  position: absolute;
  color: white;
  background: #E49393;
  width: 200px;
  display: flex;
  align-items: top;
  justify-content: center;
 

`;

const Newsletter = () => {
  return (
    <Container>
    
    <TitleDiv>
    <Title>Newsletter</Title>

    </TitleDiv>
      <Wrapper>
      
        <Desc>Get timely updates from your favorite products.</Desc>
        <InputContainer>
          <Input placeholder="Your email" />
          <Button>
            <Send />
          </Button>
        </InputContainer>
      </Wrapper>
    </Container>
  );
};

export default Newsletter;
