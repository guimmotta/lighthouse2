import React from "react";
import * as S from "./styles";
import { FaLaptop } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaFlag } from "react-icons/fa";

// TypeScript-safe cast
const FaLaptopIcon = FaLaptop as React.FC<React.SVGProps<SVGSVGElement>>;
// TypeScript-safe cast
const FaUsersIcon = FaUsers as React.FC<React.SVGProps<SVGSVGElement>>;
// TypeScript-safe cast
const FaFlagIcon = FaFlag as React.FC<React.SVGProps<SVGSVGElement>>;

const Features: React.FC = () => {
  return (
    <S.FeaturesSection id="features">
      <S.Title>Why Choose Lighthouse?</S.Title>
      <S.FeaturesGrid>
        <S.FeatureCard>
          <FaLaptopIcon />
          <h3>Interactive Lessons</h3>
          <p>Learn English with modern, easy-to-follow lessons accessible anywhere.</p>
        </S.FeatureCard>
        <S.FeatureCard>
          <FaUsersIcon />
          <h3>Community Support</h3>
          <p>Practice with peers and improve through group exercises and discussions.</p>
        </S.FeatureCard>
        <S.FeatureCard>
          <FaFlagIcon />
          <h3>Fluency Goals</h3>
          <p>Stay on track with guided plans that push you toward real-world fluency.</p>
        </S.FeatureCard>
      </S.FeaturesGrid>
    </S.FeaturesSection>
  );
};

export default Features;
