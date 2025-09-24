import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const HeaderWrapper = styled.header`
  background-color: ${props => props.theme.primary};
  color: white;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: ${props => props.theme.hoverShadow};
;`

const Logo = styled.h1`
  margin: 0;
  font-size: 1.5rem;
;`

const Nav = styled.nav`
  display: flex;
  gap: 20px;
;`

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  transition: ${props => props.theme.transition};

  &:hover {
    color: ${props => props.theme.secondary};
    transform: scale(1.05);
  }
;`

function Header() {
  return (
    <HeaderWrapper>
      <Logo>my store </Logo>
      <Nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products"> Protucts </NavLink>
        <NavLink to="/cart"> Cart </NavLink>
      </Nav>
    </HeaderWrapper>
  );
}

export default Header;