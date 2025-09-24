import React from 'react';
import styled from 'styled-components';

import product1 from '../images/product1.jpeg';
import product2 from '../images/product2.jpeg';
import product3 from '../images/product3.jpeg';
import product4 from '../images/product4.jpeg';

const ProductsWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px;
;`

const ProductCard = styled.div`
  background-color: ${props => props.theme.background};
  padding: 20px;
  border-radius: 10px;
  box-shadow: ${props => props.theme.hoverShadow};
  transition: ${props => props.theme.transition};
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 10px;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
;`

const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
;`

const ProductTitle = styled.h3`
  margin: 10px 0;
  font-size: 1.2rem;
  color: ${props => props.theme.text};
;`

const ProductPrice = styled.p`
  font-size: 1rem;
  font-weight: bold;
  color: ${props => props.theme.primary};
;`

const ProductDescription = styled.p`
  font-size: 0.9rem;
  color: ${props => props.theme.text};
  line-height: 1.4;
  margin: 10px 0;
;`

const AddToCartButton = styled.button`
  background-color: ${props => props.theme.secondary};
  color: white;
  padding: 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: ${props => props.theme.transition};

  &:hover {
    background-color: ${props => props.theme.primary};
    transform: translateY(-2px);
  }
;`

const products = [
  {
    id: 1,
    name: 'the first product',
    price: '$10',
    description: 'This sofa features a modern and comfortable design, with its soft fabric adding a touch of luxury',
    image: product1 ,
  },
  {
    id: 2,
    name: 'the secound product ',
    price: '$20',
    description: 'This sofa is distinguished by its modern style and exceptional comfort, as its luxurious fabric adds a touch of elegance and sophistication.',
    image: product2 ,
  },
  {
    id: 3,
    name: 'The third product',
    price: '$15',
    description: ' This sofa is distinguished by its intricate stitching details that add a touch of luxury.',
    image: product3,
  },
  {
    id: 4,
    name: 'the fourth product  ',
    price: '$25',
    description: 'A standout product with a modern design that suits all tastes and adds an aesthetic touch.',
    image: product4 ,
  },


];

function Products() {
  return (
    <ProductsWrapper>
      {products.map(product => (
        <ProductCard key={product.id}>
          <ProductImage src={product.image} alt={product.name} />
          <ProductTitle>{product.name}</ProductTitle>
          <ProductPrice>{product.price}</ProductPrice>
          <ProductDescription>{product.description}</ProductDescription>
          <AddToCartButton>Add to cart</AddToCartButton>
        </ProductCard>
      ))}
    </ProductsWrapper>
  );
}

export default Products;
