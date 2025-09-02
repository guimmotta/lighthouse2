import React from "react";
import styled from "styled-components";

const TestimonialsSection = styled.section`
  padding: 4rem 10%;
  background: white;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
`;

const Card = styled.div`
  background: #f9fafc;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);

  p {
    font-style: italic;
    margin-bottom: 1rem;
  }

  h4 {
    font-weight: bold;
    color: #004080;
  }
`;

const Testimonials: React.FC = () => {
  return (
    <TestimonialsSection id="testimonials">
      <Title>What Our Students Say</Title>
      <Grid>
        <Card>
          <p>"Lighthouse transformed my English learning journey. Highly recommended!"</p>
          <h4>- Ana M.</h4>
        </Card>
        <Card>
          <p>"The guided study plan kept me motivated and consistent every week."</p>
          <h4>- Carlos R.</h4>
        </Card>
        <Card>
          <p>"Thanks to Lighthouse, I can confidently speak English at work now!"</p>
          <h4>- Julia T.</h4>
        </Card>
      </Grid>
    </TestimonialsSection>
  );
};

export default Testimonials;
