import React from 'react';
import styled from 'styled-components';

const HomeWrapper = styled.div`
  text-align: center;
;`

const Hero = styled.section`
  background-color: ${props => props.theme.background};
  padding: 50px;
  border-radius: 10px;
  box-shadow: ${props => props.theme.hoverShadow};
  transition: ${props => props.theme.transition};

  &:hover {
    transform: translateY(-5px);
  }
;`

function Home() {
  return (
    <HomeWrapper>
      <Hero>
        <h2 >  Welcome to Alaa's Home Furniture Store! </h2>
        <p>  Every corner of your home deserves a touch of beauty. Enjoy shopping for furniture with us   </p>
      </Hero>
    </HomeWrapper>
  );
}

export default Home;