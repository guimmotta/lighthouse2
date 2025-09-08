import React from "react";
import * as S from "./styles";

const CallToAction: React.FC = () => {
  return (
    <S.Section id="contact">
      <S.Title>Start Your Journey Today</S.Title>
      <S.Subtitle>Join Lighthouse and achieve English fluency with confidence.</S.Subtitle>
      <S.Button href="#contact">Sign Up Now</S.Button>
    </S.Section>
  );
};

export default CallToAction;
