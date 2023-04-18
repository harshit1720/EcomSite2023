import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import Badge from "@material-ui/core/Badge";
import ShoppingCart from "@material-ui/icons/ShoppingCartOutlined";
import logo from "../images/logo.png"

import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
const LogoImg = styled.img`
  align-self: start;
  width: 50px;
  border-radius: 50%;
 
`;

const NavbarWrapper = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #91C788;
  padding: 10px;
  padding-bottom: 20px;
  position: relative;
  height: 40px;
  @media (max-width: 704px) {
    flex-direction: column;
    padding: 1rem;
    
  }
`;

const NavLinkWrapper = styled.div`
  @media (max-width: 704px) {
    display: ${(props) => (props.active ? "block" : "none")};
    text-align: center;
    padding: 2rem 0;
   
  }
`;

const StyledNavLink = styled(NavLink)`
  text-decoration: none;
  transition: 0.2s;
  color: white;
  margin-left: 2rem;
  &:last-child {
    background: #52734D;
    padding: 0.5rem 1rem;
    margin-right: 10px;
    border-radius: 30px;
    &:hover {
      color: white;
    }
    &.${(props) => props.activeclassname} {
      color: white;
    }
  }
  &.${(props) => props.activeclassname} {
    color: #007dfc;
  }
  &:hover {
    color: #007dfc;
  }
  @media (max-width: 704px) {
    display: block;
    margin: 2rem auto;
  }
`;

const StyledFontAwesomeIcon = styled.div`
  display: none;
  position: absolute;
  right: 20px;
  top: 13px;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  @media (max-width: 704px){
    display: block;
  }
`;

const About = () => {
  const cart = useSelector(state=>state.cart)
  const quantity = useSelector(state=>state.cart.quantity)
  const [active, setActive] = useState(false);
  const link = [
    {
      page: "Home",
      href: "/",
    },
    { page: "About", href: "/about" },
    { page: "Blog", href: "/blog" },
    {
      page: "Services",
      href: "/services",
    },
   
  ];
  return (
    <NavbarWrapper>
      <LogoImg src={logo} alt="logo" />
      <StyledFontAwesomeIcon  onClick={() => setActive(!active)}>
      {active?<FaTimes/>:<FaBars/>}
        </StyledFontAwesomeIcon>
      <NavLinkWrapper active={active}>
        {link.map((link) => (
          <StyledNavLink
            activeclassname="active"
            key={link.page}
            to={link.href}
          >
            {link.page}
          </StyledNavLink>
          
        ))}
        <Link to="/cart">

        <Badge badgeContent={quantity} color="primary">
                <ShoppingCart style={{marginLeft: "10px", marginRoght: "10px" , color: "white"}}> </ShoppingCart>
              </Badge>
        </Link>
      </NavLinkWrapper>
    </NavbarWrapper>
  );
};

export default About;