import React from "react";
import styled from "styled-components";

const FooterContainer = styled.footer`
  background: #00264d;
  color: white;
  text-align: center;
  padding: 1.5rem;
  font-size: 0.9rem;
`;

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      © {new Date().getFullYear()} Lighthouse. All rights reserved.
    </FooterContainer>
  );
};

export default Footer;
