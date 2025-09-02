import React from "react";
import styled from "styled-components";

const Section = styled.section`
  padding: 4rem 10%;
  background: linear-gradient(135deg, #004080, #007acc);
  text-align: center;
  color: white;
`;

const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  margin-bottom: 2rem;
  font-size: 1.1rem;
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

const CallToAction: React.FC = () => {
  return (
    <Section id="contact">
      <Title>Start Your Journey Today</Title>
      <Subtitle>Join Lighthouse and achieve English fluency with confidence.</Subtitle>
      <Button href="#contact">Sign Up Now</Button>
    </Section>
  );
};

export default CallToAction;
