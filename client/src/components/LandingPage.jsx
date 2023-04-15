import SearchIcon from "@material-ui/icons/Search";
import Badge from "@material-ui/core/Badge";
import ShoppingCart from "@material-ui/icons/ShoppingCartOutlined";
import UserIcon from "@material-ui/icons/PersonOutlineOutlined";
import styled from "styled-components";
import React from "react";
import { mobile } from "../responsive";
import { InputBase } from "@material-ui/core";
import { AccountCircle } from "@material-ui/icons";
import { IconButton } from "@material-ui/core";
import MenuIcon from "@material-ui/icons/Menu";
import CloseIcon from "@material-ui/icons/Close";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Container = styled.div`
  background: url("https://images.hdqwalls.com/download/kendall-jenner-ensaio-fotografico-4k-k4-1920x1080.jpg");
  height: 100vh;

  background-size: cover;
  background-position: center;
  overflow-x: hidden;
  overflow-y: hidden;
  border: none;
`;

const Wrapper = styled.div`
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  ${mobile({ padding: "10px 0px" })}
`;
const Left = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
`;
const SearchContainer = styled.div`
  display: flex;
  width: 300px;
  align-items: center;
  background-color: #eaeaea;
  border-radius: 20px;
  margin: 0 20px;
  padding: 0px;
  border: 0.5px solid lightgray;
  &:hover {
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.2);
  }
`;

const SearchInput = styled(InputBase)`
  border: none;
  width: 300px;
  margin-left: 5px;
  flex: 1;

  ${mobile({ width: "50px" })}
`;
const Center = styled.div`
  flex: 1;
  text-align: center;
`;
const Logo = styled.h1`
  font-weight: bold;
  cursor: pointer;
  background: linear-gradient(90deg, #4776e6 0%, #e954e2 75%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  ${mobile({ fontSize: "24px" })}
  color: white;
  &:hover {
    transform: scale(1.1);
  }
`;
const Right = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  ${mobile({ flex: 2, justifyContent: "center" })}
`;

const MenuItem = styled.div`
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  color: white;
  margin-left: 25px;
  &:hover {
    transform: scale(1.1);
  }
  &:hover {
    color: white;
  }
  ${mobile({ fontSize: "12px", marginLeft: "10px" })}
`;

const NavLink = styled.a`
  font-size: 16px;
  font-weight: bold;
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    color: black;
  }
`;
const AccountIcon = styled(AccountCircle)`
  font-size: 35px;
  font-weight: bold;
  color: #000000;
  margin-right: 20px;

  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }
  &:hover {
    color: teal;
  }
`;
const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  justify-content: space-around;
  text-align: center;
  width: 300px;
  color: white;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.2);
  padding: 0px;
  z-index: 999;
  background-color: gray;
  transition: transform 0.3s ease-in-out;
  transform: ${({ open }) => (open ? "translateX(0)" : "translateX(-100%)")};
`;
const NavMenu = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 45px;
  color: white;
`;
const NavMenuItem = styled.li`
  margin: 10px 0;

  &:hover {
    transform: scale(1.1);
  }
  &:hover {
    color: black;
  }
`;
const IconButtonWrapper = styled.div`
  color: black;
  justify-content: right;

  &:hover {
    color: teal;
  }
`;

const StyleCloseIcon = styled(CloseIcon)`
  cursor: pointer;
`;

const LoginIcon = styled.div`
  display: flex;
`;

const Image_1 = styled.div`
  height: 70%;
  width: 30%;
  display: flex;
  flex-direction: column;
  align-content: center;
  justify-content: center;
  margin-left: 70px;
`;
const Headings = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;
const Heading_1 = styled.div`
  text-align: center;
  font-size: 40px;
  color: white;
`;
const Heading_2 = styled.div`
  font-size: 30px;
  color: white;
  text-align: center;
`;
const Heading_3 = styled.div`
  text-align: center;
  font-size: 30px;
  color: white;
`;

const Button = styled.button`
  width: 120px;
  height: 44px;
  margin-left: 31%;
  margin-top: 20px;
  border: 2px solid white;
  background-color: transparent;
  color: white;
  cursor: pointer;
  &:hover {
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.9);
    background: linear-gradient(90deg, #4776e6 0%, #e954e2 75%);
  }
`;

const LandingPage = () => {
  const [open, setOpen] = useState(false);

  const toggleNav = () => {
    setOpen(!open);
  };

  const quantity = useSelector((state) => state.cart.quantity);

  return (
    <Container>
      <Wrapper>
        <Left>
          <IconButtonWrapper>
            <IconButton style={{ color: "white" }} onClick={toggleNav}>
              {open ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          </IconButtonWrapper>
          <Nav open={open}>
            <NavMenu>
              <IconButtonWrapper>
                <StyleCloseIcon
                  style={{ color: "white" }}
                  onClick={() => {
                    setOpen(false);
                  }}
                >
                  <MenuIcon />
                </StyleCloseIcon>
              </IconButtonWrapper>
              <NavMenuItem>
                <NavLink href="/">Home</NavLink>
              </NavMenuItem>
              <NavMenuItem>
                <NavLink href="/products">Products</NavLink>
              </NavMenuItem>
              <NavMenuItem>
                <NavLink href="/categories">Categorie</NavLink>
              </NavMenuItem>
              <NavMenuItem>
                <NavLink href="/about">About Us</NavLink>
              </NavMenuItem>
              <NavMenuItem>
                <NavLink href="/contact">Contact Us</NavLink>
              </NavMenuItem>
            </NavMenu>
          </Nav>
          <Link
            to="/"
            style={{ textDecoration: "none", outline: "none", color: "black" }}
          >
            <Logo>ShopSide</Logo>
          </Link>
        </Left>
        <Center></Center>

        <Right>
          <LoginIcon>
            <Link to="/login">
              <UserIcon
                style={{
                  color: "white",
                  paddingRight: "20px",
                  cursor: "pointer",
                  transform: "scale(1)",
                  transition: "transform 0.2s ease-in-out",
                }}
                onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
                onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
              />
            </Link>
            <>|</>
          </LoginIcon>
          <Link to="/cart">
            <MenuItem>
              <Badge badgeContent={quantity} color="primary">
                <ShoppingCart></ShoppingCart>
              </Badge>
            </MenuItem>
          </Link>
        </Right>
      </Wrapper>
      <Image_1>
        <Headings>
          <Heading_1>Welcome to</Heading_1>
          <Heading_2>ShopSide</Heading_2>
          <Heading_3>New Collection</Heading_3>
        </Headings>
        <Link to="/cards">
          <Button>Discover Now</Button>
        </Link>
      </Image_1>
    </Container>
  );
};

export default LandingPage;
