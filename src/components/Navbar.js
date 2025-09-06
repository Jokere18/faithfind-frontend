import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { 
  NavbarContainer, 
  NavbarContent, 
  NavBrand, 
  NavLinks, 
  NavLink,
  Container,
  PrimaryButton,
  SecondaryButton
} from '../styles/StyledComponents';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <NavbarContainer>
      <Container>
        <NavbarContent>
          <NavBrand as={Link} to="/">
            <FaHeart />
            FaithFinds
          </NavBrand>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMenu}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: '1.5rem',
              cursor: 'pointer',
            }}
            className="mobile-toggle"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          <NavLinks isOpen={isMenuOpen}>
            <NavLink as={Link} to="/" onClick={() => setIsMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink as={Link} to="/events" onClick={() => setIsMenuOpen(false)}>
              Events
            </NavLink>
            
            {isAuthenticated ? (
              <>
                <NavLink as={Link} to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                  My Dashboard
                </NavLink>
                {user?.is_admin && (
                  <NavLink as={Link} to="/admin" onClick={() => setIsMenuOpen(false)}>
                    Admin
                  </NavLink>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>
                    Welcome, {user?.username}
                  </span>
                  <SecondaryButton onClick={handleLogout} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                    Logout
                  </SecondaryButton>
                </div>
              </>
            ) : (
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <SecondaryButton as={Link} to="/login" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                  Login
                </SecondaryButton>
                <PrimaryButton as={Link} to="/register" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                  Register
                </PrimaryButton>
              </div>
            )}
          </NavLinks>
        </NavbarContent>
      </Container>

      <style jsx>{`
        @media (max-width: 768px) {
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </NavbarContainer>
  );
};

export default Navbar;