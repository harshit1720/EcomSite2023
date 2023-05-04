import styled from "styled-components";
import Navbar from "./../components/Navbar";
import img from "../images/bg1.jpg";
import img2 from "../images/1.png";
import Footer from "./../components/Footer";
import { FaUserCog } from "react-icons/fa";

const Profile = () => {
  return (
    <>
      <Navbar />
      <Wrapper>
        <ProfileCard>
          <BackgroundImg>
            <BackImg src={img} alt="User background" />
          </BackgroundImg>
          <UserImg>
            <UserImage src={img2} alt="User profile" />
          </UserImg>
          <UserInfo>
            <UserName>Admin</UserName>
            <UserEmail>admin@example.com</UserEmail>
            <SettingIcon>
              <FaUserCog />
            </SettingIcon>
          </UserInfo>
        </ProfileCard>
        <ProfileForm>
          <InputWrapper>
            <label>Username</label>
            <input type="text" />
          </InputWrapper>
          <InputWrapper>
            <label>Email Address</label>
            <input type="email" />
          </InputWrapper>
          <InputWrapper>
            <label>New Password</label>
            <input type="password" />
          </InputWrapper>
          <InputWrapper>
            <label>Confirm Password</label>
            <input type="password" />
          </InputWrapper>
          <Button type="submit">Update Profile</Button>
        </ProfileForm>
      </Wrapper>
      <Footer />
    </>
  );
};

const Wrapper = styled.div`
  display: flex;
  justify-content: center;

  align-items: center;
  margin-top: 100px;
  margin-bottom: 50px;
`;

const ProfileCard = styled.div`
  display: grid;
  grid-template-rows: 90px 48px 48px 1fr;
  grid-template-columns: 1fr;
  border-radius: 20px 20px 16px 16px;
  background-color: white;
  width: 400px;

  border: 1px solid #ecebeb;
  margin-right: 2rem;
  &:hover {
    box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;
  }
`;
const BackgroundImg = styled.div`
  grid-row: 1/3;
  grid-column: 1 / -1;
`;

const BackImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16px 16px 0px 0px;
`;
const UserImg = styled.div`
  grid-row: 2 / 4;
  grid-column: 1 / -1;
  padding: 0.24px 20px;
  z-index: 1;
`;
const UserImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
`;

const UserInfo = styled.div`
  text-align: center;
  margin-bottom: 20px;
`;

const UserName = styled.h2`
  font-size: 24px;
  font-weight: 700;
  font-family: sans-serif;
  margin-bottom: 5px;
`;

const UserEmail = styled.p`
  font-size: 16px;
`;
const SettingIcon = styled.div`
  font-size: 24px;
  cursor: pointer;
  padding-top: 20px;
  &:hover {
    color: #08a3f4;
  }
`;

const ProfileForm = styled.form`
  display: flex;
  border: 1px solid #ecebeb;
  border-radius: 10px;
  flex-direction: column;
  width: 500px;
  padding: 20px;
  background-color: #e6e6e6;
`;

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 10px;

  label {
    font-size: 14px;
    font-family: sans-serif;
    margin-bottom: 5px;
  }

  input {
    border: 1px solid #faf8f8;
    border-radius: 10px;
    padding: 10px;

    box-shadow: 0 0 5px rgba(0, 0, 0, 0.4);
    outline: none;
  }
`;

const Button = styled.button`
  background-color: #08a3f4;
  color: #fff;
  border: 2px solid #08a3f4;
  font-size: 16px;
  font-family: sans-serif;
  font-weight: 600;
  height: 40px;
  padding: 10px 20px;
  border-radius: 10px;
  margin-top: 10px;
  cursor: pointer;

  &:hover {
    background-color: white;
    color: #08a3f4;
  }
`;

export default Profile;
