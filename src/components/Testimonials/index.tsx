import React from "react";
import * as S from "./styles";

const Testimonials: React.FC = () => {
  return (
    <S.TestimonialsSection id="testimonials">
      <S.Title>What Our Students Say</S.Title>
      <S.Grid>
        <S.Card>
          <p>"Lighthouse transformed my English learning journey. Highly recommended!"</p>
          <h4>- Ana M.</h4>
        </S.Card>
        <S.Card>
          <p>"The guided study plan kept me motivated and consistent every week."</p>
          <h4>- Carlos R.</h4>
        </S.Card>
        <S.Card>
          <p>"Thanks to Lighthouse, I can confidently speak English at work now!"</p>
          <h4>- Julia T.</h4>
        </S.Card>
      </S.Grid>
    </S.TestimonialsSection>
  );
};

export default Testimonials;
