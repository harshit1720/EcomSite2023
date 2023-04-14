import React, { useState } from "react";
import styled from "styled-components";
import img1 from "../images/bg1.jpg";
import img2 from "../images/bg2.jpg";
import img3 from "../images/bg3.jpg";

const Testing = () => {
  const images = [img1, img2, img3];
  const [currentImage, setCurrentImage] = useState(0);

  const handleNext = () => {
    setCurrentImage((currentImage + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentImage((currentImage + images.length - 1) % images.length);
  };

  return (
    <BannerSliderWrapper>
      <BannerSliderImageWrapper currentImage={currentImage}>
        {images.map((img, i) => (
          <BannerSliderImage key={i} src={img} alt={`Banner ${i}`} />
        ))}
      </BannerSliderImageWrapper>
      <BannerSliderControls>
        <BannerSliderControlButton onClick={handlePrev}>Prev</BannerSliderControlButton>
        <BannerSliderControlButton onClick={handleNext}>Next</BannerSliderControlButton>
      </BannerSliderControls>
    </BannerSliderWrapper>
  );
};

const BannerSliderWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 500px;
  overflow: hidden;
`;

const BannerSliderImageWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 300%;
  height: 100%;
  transition: transform 0.5s ease-in-out;
  transform: ${({ currentImage }) => `translateX(-${currentImage * 33.33}%)`};
`;

const BannerSliderImage = styled.img`
  float: left;
  width: 33.33%;
  height: 100%;
`;

const BannerSliderControls = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
`;

const BannerSliderControlButton = styled.button`
  padding: 10px 20px;
  font-size: 16px;
  border-radius: 5px;
  border: none;
  background-color: #fff;
  color: #333;
  box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.2);
  margin: 0 10px;

  &:hover {
    background-color: #333;
    color: #fff;
    cursor: pointer;
  }
`;

export default Testing;