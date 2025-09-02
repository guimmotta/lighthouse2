import React from "react";
import styled from "styled-components";

const HeroSection = styled.section`
  height: 90vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 0 1rem;
  background: linear-gradient(135deg, #004080, #007acc);
  color: white;
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  max-width: 600px;
  margin-bottom: 2rem;
`;

const Button = styled.a`
  background: white;
  color: #004080;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #f0f0f0;
  }
`;

const Hero: React.FC = () => {
  return (
    <HeroSection>
      <Title>Master English with Lighthouse</Title>
      <Subtitle>
        Your guided plan to learn, practice, and achieve fluency in English with
        confidence.
      </Subtitle>
      <Button href="#contact">Get Started</Button>
    </HeroSection>
  );
};

export default Hero;
