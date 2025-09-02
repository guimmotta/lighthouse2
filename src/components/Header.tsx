import React from "react";
import styled from "styled-components";
import { FaBook } from "react-icons/fa";

// TypeScript-safe cast
const FaBookIcon = FaBook as React.FC<React.SVGProps<SVGSVGElement>>;

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 5%;
  background: white;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #004080;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: 1.5rem;

  a {
    font-size: 1rem;
    font-weight: 500;
    color: #333;
    transition: 0.3s;
  }

  a:hover {
    color: #004080;
  }
`;

const Header: React.FC = () => {
  return (
    <HeaderContainer>
      <Logo>
        <FaBookIcon /> {/* optional size */}
        Lighthouse
      </Logo>
      <Nav>
        <a href="#features">Features</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#contact">Contact</a>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;