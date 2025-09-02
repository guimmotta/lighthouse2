import React from "react";
import styled from "styled-components";
import { FaLaptop } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaFlag } from "react-icons/fa";

// TypeScript-safe cast
const FaLaptopIcon = FaLaptop as React.FC<React.SVGProps<SVGSVGElement>>;
// TypeScript-safe cast
const FaUsersIcon = FaUsers as React.FC<React.SVGProps<SVGSVGElement>>;
// TypeScript-safe cast
const FaFlagIcon = FaFlag as React.FC<React.SVGProps<SVGSVGElement>>;

const FeaturesSection = styled.section`
  padding: 4rem 10%;
  background: #f9fafc;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const FeatureCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }

  svg {
    font-size: 2rem;
    color: #004080;
    margin-bottom: 1rem;
  }

  h3 {
    margin-bottom: 1rem;
    font-size: 1.2rem;
    color: #004080;
  }

  p {
    font-size: 0.95rem;
    color: #555;
  }
`;

const Features: React.FC = () => {
  return (
    <FeaturesSection id="features">
      <Title>Why Choose Lighthouse?</Title>
      <FeaturesGrid>
        <FeatureCard>
          <FaLaptopIcon />
          <h3>Interactive Lessons</h3>
          <p>Learn English with modern, easy-to-follow lessons accessible anywhere.</p>
        </FeatureCard>
        <FeatureCard>
          <FaUsersIcon />
          <h3>Community Support</h3>
          <p>Practice with peers and improve through group exercises and discussions.</p>
        </FeatureCard>
        <FeatureCard>
          <FaFlagIcon />
          <h3>Fluency Goals</h3>
          <p>Stay on track with guided plans that push you toward real-world fluency.</p>
        </FeatureCard>
      </FeaturesGrid>
    </FeaturesSection>
  );
};

export default Features;
