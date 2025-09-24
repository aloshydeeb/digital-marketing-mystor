import React from 'react';
import styled from 'styled-components';

const FooterWrapper = styled.footer`
  background-color: ${props => props.theme.primary};
  color: white;
  padding: 10px;
  text-align: center;
  margin-top: auto;
;`


function Footer() {
  return (
    <FooterWrapper>
      <p>© 2025 متجري الخاص. جميع الحقوق محفوظة.</p>
      <p>اتصل بنا: info@mystore.com</p>
    </FooterWrapper>
  );
}

export default Footer;