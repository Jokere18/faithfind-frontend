import React from 'react';
import { FaHeart, FaQuoteLeft } from 'react-icons/fa';
import { FooterContainer, ChurchDecoration, Container } from '../styles/StyledComponents';

const Footer = () => {
  return (
    <FooterContainer>
      <Container>
        <div style={{ marginBottom: '2rem' }}>
          <ChurchDecoration />
          <h5 style={{ 
            color: '#D4A574', 
            fontFamily: "'Playfair Display', serif",
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}>
            <FaHeart />
            FaithFinds
          </h5>
          <p style={{ 
            color: 'rgba(255, 255, 255, 0.8)',
            marginBottom: '1.5rem',
            fontSize: '1.1rem'
          }}>
            Connecting faith communities through service and fellowship
          </p>
          <div style={{ marginBottom: '2rem' }}>
            <FaQuoteLeft style={{ color: '#D4A574', marginBottom: '0.5rem' }} />
            <em style={{ 
              color: 'rgba(255, 255, 255, 0.9)', 
              fontStyle: 'italic',
              fontSize: '1rem',
              lineHeight: '1.6'
            }}>
              "And let us consider how we may spur one another on toward love and good deeds."
            </em>
            <br />
            <small style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
              - Hebrews 10:24
            </small>
          </div>
        </div>
        
        <hr style={{ 
          borderColor: 'rgba(255, 255, 255, 0.2)',
          margin: '2rem 0'
        }} />
        
        <p style={{ 
          color: 'rgba(255, 255, 255, 0.6)', 
          margin: 0,
          fontSize: '0.9rem'
        }}>
          &copy; 2025 FaithFinds. Built with ❤️ for faith communities everywhere.
        </p>
      </Container>
    </FooterContainer>
  );
};

export default Footer;