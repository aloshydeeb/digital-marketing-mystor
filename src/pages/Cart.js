import React from 'react';
import styled from 'styled-components';

const CartWrapper = styled.div`
  text-align: center;
;`

function Cart() {
  return (
    <CartWrapper>
      <h2>Shopping Cart </h2>
      <p>  Your shopping cart is empty. Add your products now. </p>
    </CartWrapper>
  );
}

export default Cart;