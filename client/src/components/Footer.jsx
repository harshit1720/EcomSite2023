<<<<<<< HEAD:client/src/components/Footer.jsx
import Facebook from '@material-ui/icons/Facebook';
import Instagram from '@material-ui/icons/Instagram';
import Mail from '@material-ui/icons/MailOutline';
import Phone from '@material-ui/icons/Phone';
import Pinterest from '@material-ui/icons/Pinterest';
import Room from '@material-ui/icons/Room';
import Twitter from '@material-ui/icons/Twitter';
import styled from "styled-components";
import { mobile } from '../responsive';

=======
import Facebook from "@material-ui/icons/Facebook";
import Instagram from "@material-ui/icons/Instagram";
import Mail from "@material-ui/icons/MailOutline";
import Phone from "@material-ui/icons/Phone";
import Pinterest from "@material-ui/icons/Pinterest";
import Room from "@material-ui/icons/Room";
import Twitter from "@material-ui/icons/Twitter";
import styled from "styled-components";
import { mobile } from "../responsive";
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc:src/components/Footer.jsx

const Container = styled.div`
  display: flex;
  ${mobile({ flexDirection: "column" })}
`;

const Left = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
`;

const Logo = styled.h1``;

const Desc = styled.p`
  margin: 20px 0px;
`;

const SocialContainer = styled.div`
  display: flex;
`;

const SocialIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: white;
  background-color: #${(props) => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
<<<<<<< HEAD:client/src/components/Footer.jsx
=======
  cursor: pointer;
  &:hover {
    transform: scale(1.1);
  }
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc:src/components/Footer.jsx
`;

const Center = styled.div`
  flex: 1;
  padding: 20px;
<<<<<<< HEAD:client/src/components/Footer.jsx
  ${mobile({ display:"none" })}
=======
  ${mobile({ display: "none" })}
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc:src/components/Footer.jsx
`;

const Title = styled.h3`
  margin-bottom: 30px;
`;

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
`;

const ListItem = styled.li`
  width: 50%;
  margin-bottom: 10px;
`;

const Right = styled.div`
  flex: 1;
  padding: 20px;
  ${mobile({ backgroundColor: "#AACDBE" })}
<<<<<<< HEAD:client/src/components/Footer.jsx

=======
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc:src/components/Footer.jsx
`;

const ContactItem = styled.div`
  margin-bottom: 20px;
  display: flex;
  align-items: center;
`;

const Payment = styled.img`
<<<<<<< HEAD:client/src/components/Footer.jsx
    width: 50%;
=======
  width: 50%;
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc:src/components/Footer.jsx
`;

const Footer = () => {
  return (
    <Container>
      <Left>
        <Logo>ShopSide</Logo>
        <Desc>
          There are many variations of passages of Lorem Ipsum available, but
          the majority have suffered alteration in some form, by injected
          humour, or randomised words which don’t look even slightly believable.
        </Desc>
        <SocialContainer>
          <SocialIcon color="3B5999">
            <Facebook />
          </SocialIcon>
          <SocialIcon color="E4405F">
            <Instagram />
          </SocialIcon>
          <SocialIcon color="55ACEE">
            <Twitter />
          </SocialIcon>
          <SocialIcon color="E60023">
            <Pinterest />
          </SocialIcon>
        </SocialContainer>
      </Left>
      <Center>
        <Title>Useful Links</Title>
        <List>
          <ListItem>Home</ListItem>
          <ListItem>Cart</ListItem>
          <ListItem>Man Fashion</ListItem>
          <ListItem>Woman Fashion</ListItem>
          <ListItem>Accessories</ListItem>
          <ListItem>My Account</ListItem>
          <ListItem>Order Tracking</ListItem>
          <ListItem>Wishlist</ListItem>
          <ListItem>Wishlist</ListItem>
          <ListItem>Terms</ListItem>
        </List>
      </Center>
      <Right>
        <Title>Contact</Title>
        <ContactItem>
<<<<<<< HEAD:client/src/components/Footer.jsx
          <Room style={{marginRight:"10px"}}/> Dudh wle ki gaali k samne phone kr dena 
        </ContactItem>
        <ContactItem>
          <Phone style={{marginRight:"10px"}}/> +99998888777
        </ContactItem>
        <ContactItem>
          <Mail style={{marginRight:"10px"}} /> contact@shopside.com
=======
          <Room style={{ marginRight: "10px" }} /> Whizoid Indore, Madhya
          Pradesh
        </ContactItem>
        <ContactItem>
          <Phone style={{ marginRight: "10px" }} /> +99998888777
        </ContactItem>
        <ContactItem>
          <Mail style={{ marginRight: "10px" }} /> contact@shopside.com
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc:src/components/Footer.jsx
        </ContactItem>
        <Payment src="https://i.ibb.co/Qfvn4z6/payment.png" />
      </Right>
    </Container>
  );
};

<<<<<<< HEAD:client/src/components/Footer.jsx
export default Footer;
=======
export default Footer;
>>>>>>> 203fb06f475a087a28b8777b2af46508f57858bc:src/components/Footer.jsx
