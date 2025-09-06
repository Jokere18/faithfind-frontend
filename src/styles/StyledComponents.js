import styled from 'styled-components';
import { motion } from 'framer-motion';

// Layout Components
export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  
  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    padding: 0 0.5rem;
  }
`;

export const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const MainContent = styled.main`
  flex: 1;
  padding: 2rem 0;
`;

// Navigation Components
export const NavbarContainer = styled.nav`
  background: ${props => props.theme.gradients.primary};
  backdrop-filter: blur(10px);
  box-shadow: ${props => props.theme.shadows.md};
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.75rem 0;
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const NavbarContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const NavBrand = styled.div`
  font-family: ${props => props.theme.fonts.heading};
  font-size: 1.8rem;
  font-weight: 700;
  color: ${props => props.theme.colors.textLight};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  svg {
    font-size: 1.5rem;
    background: ${props => props.theme.gradients.accent};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  }
`;

export const NavLinks = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  
  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: ${props => props.theme.gradients.primary};
    padding: 1rem;
    transform: ${props => props.isOpen ? 'translateY(0)' : 'translateY(-100%)'};
    opacity: ${props => props.isOpen ? 1 : 0};
    visibility: ${props => props.isOpen ? 'visible' : 'hidden'};
    transition: all 0.3s ease;
  }
`;

export const NavLink = styled.a`
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  padding: 0.5rem 1rem;
  border-radius: ${props => props.theme.radius.sm};
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    color: ${props => props.theme.colors.textLight};
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-1px);
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 2px;
    background: ${props => props.theme.colors.accent};
    transition: all 0.3s ease;
    transform: translateX(-50%);
  }
  
  &:hover::after {
    width: 80%;
  }
`;

// Hero Section
export const HeroSection = styled(motion.section)`
  background: ${props => props.theme.gradients.hero};
  border-radius: ${props => props.theme.radius.xl};
  position: relative;
  overflow: hidden;
  margin: 2rem 0;
  box-shadow: ${props => props.theme.shadows.church};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 20%, rgba(212, 165, 116, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(245, 158, 11, 0.1) 0%, transparent 50%);
  }
`;

export const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  padding: 4rem 2rem;
  text-align: center;
  
  h1 {
    color: ${props => props.theme.colors.textLight};
    font-size: 3.5rem;
    font-weight: 700;
    text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
    margin-bottom: 1rem;
  }
  
  p {
    color: rgba(255, 255, 255, 0.9);
    font-size: 1.25rem;
    font-weight: 300;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    margin-bottom: 2rem;
  }
  
  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    padding: 3rem 1.5rem;
    
    h1 {
      font-size: 2.5rem;
    }
    
    p {
      font-size: 1.1rem;
    }
  }
  
  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    h1 {
      font-size: 2rem;
    }
  }
`;

// Card Components
export const Card = styled(motion.div)`
  background: ${props => props.theme.colors.bgCard};
  border: none;
  border-radius: ${props => props.theme.radius.lg};
  box-shadow: ${props => props.theme.shadows.sm};
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(10px);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, ${props => props.theme.colors.primary}, ${props => props.theme.colors.accent}, ${props => props.theme.colors.primary});
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: ${props => props.theme.shadows.lg};
    border: 1px solid rgba(107, 70, 193, 0.1);
    
    &::before {
      opacity: 1;
    }
  }
`;

export const CardHeader = styled.div`
  background: ${props => props.theme.gradients.card};
  border: none;
  padding: 1.5rem;
  border-radius: ${props => props.theme.radius.lg} ${props => props.theme.radius.lg} 0 0;
  
  h5 {
    margin: 0;
    color: ${props => props.theme.colors.primary};
    font-weight: 600;
  }
`;

export const CardBody = styled.div`
  padding: 2rem;
  
  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    padding: 1.5rem;
  }
`;

// Button Components
export const Button = styled(motion.button)`
  font-weight: 600;
  padding: 0.75rem 2rem;
  border-radius: ${props => props.theme.radius.md};
  border: none;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  overflow: hidden;
  text-transform: none;
  letter-spacing: 0.025em;
  font-size: 1rem;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
  
  &:hover {
    transform: translateY(-2px);
  }
  
  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    padding: 0.675rem 1.5rem;
  }
`;

export const PrimaryButton = styled(Button)`
  background: ${props => props.theme.gradients.button};
  color: ${props => props.theme.colors.textLight};
  box-shadow: ${props => props.theme.shadows.sm};
  
  &:hover {
    box-shadow: ${props => props.theme.shadows.md};
    color: ${props => props.theme.colors.textLight};
  }
`;

export const SecondaryButton = styled(Button)`
  background: linear-gradient(135deg, ${props => props.theme.colors.textLight} 0%, ${props => props.theme.colors.bgSecondary} 100%);
  color: ${props => props.theme.colors.primary};
  border: 2px solid rgba(107, 70, 193, 0.1);
  
  &:hover {
    color: ${props => props.theme.colors.primary};
    box-shadow: ${props => props.theme.shadows.md};
  }
`;

export const OutlineButton = styled(Button)`
  background: transparent;
  color: ${props => props.theme.colors.primary};
  border: 2px solid ${props => props.theme.colors.primary};
  
  &:hover {
    background: ${props => props.theme.colors.primary};
    color: ${props => props.theme.colors.textLight};
  }
`;

export const SuccessButton = styled(Button)`
  background: linear-gradient(135deg, ${props => props.theme.colors.success} 0%, #059669 100%);
  color: ${props => props.theme.colors.textLight};
  
  &:hover {
    box-shadow: ${props => props.theme.shadows.md};
  }
`;

// Badge Components
export const Badge = styled.span`
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.875rem;
  letter-spacing: 0.025em;
  box-shadow: ${props => props.theme.shadows.sm};
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  
  &.worship { 
    background: linear-gradient(135deg, #6B46C1, #553C9A);
    color: white;
  }
  &.study { 
    background: linear-gradient(135deg, #059669, #047857);
    color: white;
  }
  &.fellowship { 
    background: linear-gradient(135deg, #EA580C, #DC2626);
    color: white;
  }
  &.volunteer { 
    background: linear-gradient(135deg, #10B981, #059669);
    color: white;
  }
  &.primary {
    background: ${props => props.theme.gradients.primary};
    color: white;
  }
`;

// Form Components
export const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

export const Label = styled.label`
  display: block;
  font-weight: 600;
  color: ${props => props.theme.colors.textPrimary};
  margin-bottom: 0.5rem;
`;

export const Input = styled.input`
  width: 100%;
  border: 2px solid rgba(107, 70, 193, 0.1);
  border-radius: ${props => props.theme.radius.md};
  padding: 0.875rem 1.25rem;
  font-size: 1rem;
  background: ${props => props.theme.colors.bgCard};
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(107, 70, 193, 0.1);
  }
`;

export const Select = styled.select`
  width: 100%;
  border: 2px solid rgba(107, 70, 193, 0.1);
  border-radius: ${props => props.theme.radius.md};
  padding: 0.875rem 1.25rem;
  font-size: 1rem;
  background: ${props => props.theme.colors.bgCard};
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(107, 70, 193, 0.1);
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  border: 2px solid rgba(107, 70, 193, 0.1);
  border-radius: ${props => props.theme.radius.md};
  padding: 0.875rem 1.25rem;
  font-size: 1rem;
  background: ${props => props.theme.colors.bgCard};
  transition: all 0.3s ease;
  resize: vertical;
  min-height: 120px;
  font-family: inherit;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(107, 70, 193, 0.1);
  }
`;

// Alert Components
export const Alert = styled.div`
  border: none;
  border-radius: ${props => props.theme.radius.md};
  padding: 1rem 1.5rem;
  border-left: 4px solid;
  backdrop-filter: blur(10px);
  margin-bottom: 1rem;
  
  &.success {
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1));
    border-left-color: ${props => props.theme.colors.success};
    color: #064E3B;
  }
  
  &.error {
    background: linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.1));
    border-left-color: ${props => props.theme.colors.danger};
    color: #7F1D1D;
  }
  
  &.warning {
    background: linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.1));
    border-left-color: ${props => props.theme.colors.warning};
    color: #92400E;
  }
  
  &.info {
    background: linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(14, 165, 233, 0.1));
    border-left-color: ${props => props.theme.colors.info};
    color: #0C4A6E;
  }
`;

// Grid Components
export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
  
  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const GridItem = styled(motion.div)`
  animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  animation-fill-mode: both;
  
  &:nth-child(1) { animation-delay: 0.1s; }
  &:nth-child(2) { animation-delay: 0.2s; }
  &:nth-child(3) { animation-delay: 0.3s; }
  &:nth-child(4) { animation-delay: 0.4s; }
`;

// Footer
export const FooterContainer = styled.footer`
  background: linear-gradient(135deg, ${props => props.theme.colors.textPrimary} 0%, #374151 100%);
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  padding: 3rem 2rem;
  margin-top: auto;
`;

// Loading Components
export const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid rgba(107, 70, 193, 0.1);
  border-left-color: ${props => props.theme.colors.primary};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 2rem auto;
`;

// Church Decoration
export const ChurchDecoration = styled.div`
  position: relative;
  text-align: center;
  margin: 2rem 0;
  
  &::before {
    content: '♱ ♱ ♱';
    display: block;
    color: ${props => props.theme.colors.accent};
    opacity: 0.3;
    font-size: 1.5rem;
  }
`;