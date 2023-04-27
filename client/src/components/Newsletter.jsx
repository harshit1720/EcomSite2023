import Send from "@material-ui/icons/Send";
import styled from "styled-components";
import { mobile } from "../responsive";
import img from "../images/girl.jpg"
const Container = styled.div`
width: 100%;
  height: 500px;
  margin-top: 100px;
  margin-bottom: 150px;
 
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  
`;
const Wrapper = styled.div`
  height: 100%;
  width: 100%;
  background-color: #D8D8D8;
  display: flex;
`;
const WrapperNewsletter = styled.div`
  height: 100%;
  width: 100%;
  background-color: #D8D8D8;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  
 
`;
const WrapperBlog = styled.div`
 height: 100%;
  width: 100%;
  background-color: #D8D8D8;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  position: relative;
  border-left: 4px solid white;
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
const Image = styled.img`
position: absolute;
left: 0;
  margin-left: 2px;
 
height: 100%;
`;
const P = styled.p`
position: absolute;
right: 50px;
top:90px;
background: linear-gradient(90deg, rgba(255,255,255,1) 50%, rgba(0,0,0,1) 50%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
font-size:3rem;
font-weight: bold;

`;
const P2 = styled.p`
  position: absolute;
  right: 50px;
  top: 150px;
  font-size: 2rem;
  font-weight: bold;
  background: linear-gradient(90deg, rgba(255,255,255,1) 51%, rgba(0,0,0,1) 81%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
`;

const Newsletter = () => {
  return (
    <Container>
    
    
      <Wrapper>
      <WrapperNewsletter>

      
        <Desc>Get timely updates from your favorite products.</Desc>
        <InputContainer>
          <Input placeholder="Your email" />
          <Button>
            <Send />
          </Button>
        </InputContainer>
      </WrapperNewsletter>
      <WrapperBlog>
     
          <Image src={img}></Image>
          <P>Read Blog</P>
          <P2>View Products</P2>

     
      </WrapperBlog>
      </Wrapper>
    </Container>
  );
};

export default Newsletter;
