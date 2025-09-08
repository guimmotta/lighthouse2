import styled from "styled-components";

export const TestimonialsSection = styled.section`
  padding: 4rem 10%;
  background: white;
  text-align: center;
`;

export const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
`;

export const Card = styled.div`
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
