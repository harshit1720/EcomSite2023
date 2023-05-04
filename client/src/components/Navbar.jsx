import styled from "styled-components";
import { Badge, IconButton } from "@mui/material";
import { ShoppingBagOutlined } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { logout } from "../redux/Actions/userActions";

const Navbar = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;
  const [isOpen, setIsOpen] = useState(false);
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const logoutHandler = () => {
    dispatch(logout());
  };
  return (
    <NavbarWrapper>
      <div
        style={{
          width: "80%",
          margin: "auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Brand onClick={() => navigate("/")}>
          Shop
          <BrandName>Side</BrandName>
        </Brand>

        <NavButtonWrapper>
          <div
            style={{
              display: "flex",

              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Link
              to="/products"
              style={{
                marginRight: "10px",
                color: "#08a3f4",
                textDecoration: "none",
              }}
            >
              <p>Products</p>
            </Link>
            <Link
              to="/about"
              style={{
                marginRight: "10px",
                color: "#08a3f4",
                textDecoration: "none",
              }}
            >
              <p>About Us</p>
            </Link>
            <Link
              to="/contact"
              style={{
                marginRight: "10px",
                color: "#08a3f4",
                textDecoration: "none",
              }}
            >
              <p>Contact Us</p>
            </Link>
          </div>

          {userInfo ? (
            <DropdownContainer>
              <DropdownButton onClick={handleToggle}>
                <UserName>Hi, {userInfo.name}</UserName>
                <DropdownIcon className="fa fa-chevron-down" />
              </DropdownButton>
              {isOpen && (
                <DropdownMenu>
                  <Link
                    to="/profile"
                    style={{
                      color: "black",
                      textDecoration: "none",
                    }}
                  >
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                  </Link>
                  <DropdownMenuItem>
                    <Link
                      style={{
                        color: "black",
                        textDecoration: "none",
                      }}
                      onClick={logoutHandler}
                    >
                      Logout
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenu>
              )}
            </DropdownContainer>
          ) : (
            <LoginSection>
              <Link
                to="/login"
                style={{
                  marginRight: "20px",
                  color: "black",
                  textDecoration: "none",
                }}
              >
                <p>Login</p>
              </Link>

              <Link
                to="/register"
                style={{
                  marginRight: "10px",
                  color: "black",
                  textDecoration: "none",
                }}
              >
                <p>Register</p>
              </Link>
            </LoginSection>
          )}

          <Link to="/cart">
            <NavBadge badgeContent={cartItems.length} color="primary">
              <NavIconButton>
                <ShoppingBagOutlined
                  style={{
                    cursor: "pointer",
                    color: "black",
                  }}
                />
              </NavIconButton>
            </NavBadge>
          </Link>
        </NavButtonWrapper>
      </div>
    </NavbarWrapper>
  );
};
export default Navbar;
const NavbarWrapper = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  height: 60px;
  color: white;
  background-color: white;
  color: black;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.8);
`;
// const SearchBar = styled.input`
//   position: relative;
//   width: 15px;
//   height: 15px;
//   border-radius: 20px;
//   padding: 10px;
//   transition-duration: 500ms;
//   background-repeat: no-repeat;
//   margin-top: 2px;
//   font-size: 15px;
//   cursor: "pointer";
//   color: white;
//   border: 1px solid gray;
//   overflow: hidden;
//   background-size: 22px;
//   /* background: black no-repeat transparent; */
//   background-position: 45% 50%;

//   &:hover {
//     border: "2px solid #08a3f4";
//     background-size: "22px";
//     background-position: "45% 50%";
//   }

//   &:focus {
//     width: 200px;

//     padding-left: 40px;
//     color: black;
//     border: 1px solid #08a3f4;
//     outline: none;
//     background-color: #fcf7f7;
//     background-size: 22px;
//     background: no-repeat;
//     background-position: 40% 50%;
//   }
// `;

const Brand = styled.div`
  font-size: 30px;
  font-weight: 700;
  cursor: pointer;
  color: #08a3f4;
`;

const BrandName = styled.span`
  color: black;
`;

const NavButtonWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  column-gap: 20px;
  z-index: 2;
  p {
    color: black;

    font-weight: 500;
    font-size: 16px;
    padding-left: 10px;
    &:hover {
      color: #08a3f4;
      transform: scaleX(1.1);
    }
  }
`;

const NavIconButton = styled(IconButton)`
  color: black;
  &:hover {
    cursor: pointer;
    color: #08a3f4;
    transform: scale(1.1);
  }
`;

const NavBadge = styled(Badge)`
  &:hover {
    cursor: pointer;
    color: #08a3f4;
    transform: scale(1.1);
  }

  & .MuiBadge-badge {
    right: 5px;
    top: 5px;
    padding: 0 4px;
    height: 14px;
    min-width: 13px;
  }
`;
const DropdownContainer = styled.div`
  position: relative;
  display: flex;
`;

const DropdownButton = styled.button`
  display: flex;
  align-items: center;
  background-color: transparent;
  border: none;
  cursor: pointer;
`;
const LoginSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  margin-left: 10px;
  p {
    &:hover {
      color: #08a3f4;
      transform: scale(1.1);
    }
  }
`;

const DropdownIcon = styled.i`
  font-size: 12px;
  margin-left: 0.2rem;
  &:hover {
    transform: scale(1.1);
  }
`;

const DropdownMenu = styled.ul`
  position: absolute;
  top: 80%;
  right: 0;
  z-index: 1;

  list-style: none;
  background-color: #fff;
  padding: 0.5rem;
  border: 1px solid #ddd;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  min-width: 120px;
`;

const DropdownMenuItem = styled.li`
  padding: 0.2rem;
  text-align: center;
  cursor: pointer;
  font-size: 16px;
  &:hover {
    background-color: #f2f2f2;
  }
`;

const UserName = styled.span`
  margin-right: 0.5rem;
  font-size: 14px;
`;
