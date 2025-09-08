import React from "react";
import { FaBook } from "react-icons/fa";
import * as S from "./styles";

// TypeScript-safe cast
const FaBookIcon = FaBook as React.FC<React.SVGProps<SVGSVGElement>>;

const Header: React.FC = () => {
  return (
    <S.HeaderContainer>
      <S.Logo>
        <FaBookIcon /> {/* optional size */}
        Lighthouse
      </S.Logo>
      <S.Nav>
        <a href="#features">Features</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#contact">Contact</a>
      </S.Nav>
    </S.HeaderContainer>
  );
};


export default Header;
