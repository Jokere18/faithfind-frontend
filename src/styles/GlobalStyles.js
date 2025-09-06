import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${props => props.theme.fonts.body};
    line-height: 1.7;
    color: ${props => props.theme.colors.textPrimary};
    background: linear-gradient(135deg, ${props => props.theme.colors.bgPrimary} 0%, ${props => props.theme.colors.bgSecondary} 100%);
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* Church Pattern Background */
  body::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
      radial-gradient(circle at 25% 25%, rgba(107, 70, 193, 0.03) 0%, transparent 50%),
      radial-gradient(circle at 75% 75%, rgba(212, 165, 116, 0.03) 0%, transparent 50%);
    z-index: -1;
    pointer-events: none;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${props => props.theme.fonts.heading};
    font-weight: 600;
    color: ${props => props.theme.colors.textPrimary};
    line-height: 1.3;
    margin-bottom: 0.5em;
  }

  h1 { font-size: 2.5rem; font-weight: 700; }
  h2 { font-size: 2rem; }
  h3 { font-size: 1.75rem; }
  h4 { font-size: 1.5rem; }
  h5 { font-size: 1.25rem; }
  h6 { font-size: 1.1rem; }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    cursor: pointer;
    border: none;
    background: none;
    font-family: inherit;
  }

  /* Animations */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes glow {
    0%, 100% { 
      box-shadow: 0 0 20px rgba(107, 70, 193, 0.3); 
    }
    50% { 
      box-shadow: 0 0 40px rgba(107, 70, 193, 0.5); 
    }
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  /* Responsive Design */
  @media (max-width: 768px) {
    h1 { font-size: 2rem; }
    h2 { font-size: 1.75rem; }
    h3 { font-size: 1.5rem; }
  }

  @media (max-width: 576px) {
    h1 { font-size: 1.75rem; }
    h2 { font-size: 1.5rem; }
  }
`;