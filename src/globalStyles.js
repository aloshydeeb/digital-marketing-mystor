import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    background-color: #f0f4f8;
    color: #333;
  }

  * {
    box-sizing: border-box;
  }
;`

export const theme = {
  primary: '#007bff',
  secondary: '#28a745',
  background: '#ffffff',
  text: '#212529',
  hoverShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s ease',
};