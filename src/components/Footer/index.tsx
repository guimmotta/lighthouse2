import React from "react";
import * as S from "./styles";

const Footer: React.FC = () => {
  return (
    <S.FooterContainer>
      © {new Date().getFullYear()} Lighthouse. All rights reserved.
    </S.FooterContainer>
  );
};

export default Footer;
