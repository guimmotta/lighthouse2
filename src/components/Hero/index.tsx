import React from "react";
import * as S from "./styles";

const Hero: React.FC = () => {
  return (
    <S.HeroSection>
      <S.Title>Master English with Lighthouse</S.Title>
      <S.Subtitle>
        Your guided plan to learn, practice, and achieve fluency in English with
        confidence.
      </S.Subtitle>
      <S.Button href="#contact">Get Started</S.Button>
    </S.HeroSection>
  );
};

export default Hero;
