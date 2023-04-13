import SearchIcon from "@material-ui/icons/Search";
import Badge from "@material-ui/core/Badge";
import ShoppingCart from "@material-ui/icons/ShoppingCartOutlined";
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
  height: 70px;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.4);
  border: 0.5px solid lightgray ${mobile({ height: "50px" })};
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
  ${mobile({ fontSize: "24px" })}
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

  margin-left: 25px;
  &:hover {
    transform: scale(1.1);
  }
  &:hover {
    color: teal;
  }
  ${mobile({ fontSize: "12px", marginLeft: "10px" })}
`;

const NavLink = styled.a`
  font-size: 16px;
  font-weight: bold;
  color: black;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    color: teal;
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
  background-color: #f5f2f2e0;
  color: black;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.2);
  padding: 0px;
  z-index: 999;

  transition: transform 0.3s ease-in-out;
  transform: ${({ open }) => (open ? "translateX(0)" : "translateX(-100%)")};
`;
const NavMenu = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 45px;
`;
const NavMenuItem = styled.li`
  margin: 10px 0;

  &:hover {
    transform: scale(1.1);
  }
  &:hover {
    color: teal;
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

const Navbar = () => {
  const cart = useSelector(state=>state.cart)
  const quantity = useSelector(state=>state.cart.quantity)

  










  const [open, setOpen] = useState(false);

  const toggleNav = () => {
    setOpen(!open);
  };

  

  return (
    <Container>
      <Wrapper>
        <Left>
          <IconButtonWrapper>
            <IconButton onClick={toggleNav}>
              {open ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          </IconButtonWrapper>
          <Nav open={open}>
            <NavMenu>
              <IconButtonWrapper>
                <StyleCloseIcon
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

          <SearchContainer>
            <SearchInput placeholder="Search..." />
            <SearchIcon />
          </SearchContainer>
        </Left>
        <Center>
          <Link
            to="/"
            style={{ textDecoration: "none", outline: "none", color: "black" }}
          >
            <Logo>ShopSide</Logo>
          </Link>
        </Center>

        <Right>
          <AccountIcon />
          <MenuItem>
            <NavLink href="/register">Register</NavLink>
          </MenuItem>

          <MenuItem>
            <NavLink href="/login">Sign</NavLink>
          </MenuItem>
          <Link to="/cart">
            <MenuItem>
              <Badge badgeContent={quantity} color="primary">
                <ShoppingCart></ShoppingCart>
              </Badge>
            </MenuItem>
          </Link>
        </Right>
      </Wrapper>
    </Container>
  );
};

export default Navbar;