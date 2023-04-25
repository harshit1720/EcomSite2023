import React from "react";
import styled from "styled-components";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { Delete } from "@material-ui/icons";
import img from "../images/shoe_1.jpg";

const Overlay = styled.div`
  display: hidden;
  background-color: rgba(0, 0, 0, 0.4);
  position: fixed;
  z-index: 10;
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  overflow: auto;
`;

const CartContainer = styled.div`
  position: fixed;
  right: 0;
  bottom: 0;
  width: max(400px, 30%);
  height: 100%;
  background-color: white;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

const ImageWrapper = styled.div`
  flex: 1 1 40%;
`;

const Image = styled.img`
  width: 123px;
  height: 164px;
  object-fit: contain;
`;

const ContentWrapper = styled.div`
  flex: 1 1 60%;
  margin: 0 0 0 20px;
  padding: 0 20px;
`;

const ContentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-left: 15px;
  margin-bottom: 5px;
`;

const QuantityWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1.5px solid black;
  cursor: pointer;
  margin-left: 15px;
  width: 80px;
  padding: 2px;
`;

const ActionWrapper = styled.div`
  margin: 20px 0;
`;

const SubtotalWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 20px 0;
`;

const CheckoutButton = styled.button`
  background-color: #08a3f4;
  color: white;
  border-radius: 0;
  min-width: 100%;
  padding: 10px 40px;
  margin: 20px 0;
  font-size: 16px;
  border: 2px solid #08a3f4;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.5);
  cursor: pointer;
  &:hover {
    background-color: white;
    color: #08a3f4;
  }
`;

const CartMenu = () => {
  return (
    <Overlay>
      <CartContainer>
        <div style={{ padding: "30px", overflow: "auto", height: "100%" }}>
          <Header>
            <h2>SHOPPING BAG</h2>
            <CloseIcon style={{ cursor: "pointer" }} />
          </Header>

          <div>
            <div style={{ padding: "15px 0", display: "flex" }}>
              <ImageWrapper>
                <Image alt="" src={img} />
              </ImageWrapper>
              <ContentWrapper>
                <ContentHeader>
                  <h3>Nike Shoe</h3>
                  <Delete style={{ cursor: "pointer" }} />
                </ContentHeader>
                <p>Lorem ipsum dolor</p>
                <div style={{ margin: "20px 0" }}>
                  <QuantityWrapper>
                    <RemoveIcon />
                    <span>4</span>
                    <AddIcon />
                  </QuantityWrapper>
                  <p
                    style={{
                      fontWeight: "bold",
                      margin: "25px",
                      paddingLeft: "90px",
                    }}
                  >
                    RS 555
                  </p>
                </div>
              </ContentWrapper>
            </div>
          </div>

          <ActionWrapper>
            <SubtotalWrapper>
              <p style={{ fontWeight: "bold" }}>SUBTOTAL</p>
              <p style={{ fontWeight: "bold" }}>Rs 555</p>
            </SubtotalWrapper>
            <CheckoutButton>CHECKOUT</CheckoutButton>
          </ActionWrapper>
        </div>
      </CartContainer>
    </Overlay>
  );
};

export default CartMenu;
