import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSignInAlt, FaUser, FaLock } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import {
  Container,
  Card,
  CardHeader,
  CardBody,
  FormGroup,
  Label,
  Input,
  PrimaryButton,
  Alert,
} from '../styles/StyledComponents';

const LoginPage = () => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const { login, loading, error, isAuthenticated, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    clearError();
  }, [clearError]);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(credentials);
      navigate('/dashboard');
    } catch (err) {
      // Error is handled by the auth context
    }
  };

  return (
    <Container>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        minHeight: '80vh',
        padding: '2rem 0'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ width: '100%', maxWidth: '400px' }}
        >
          <Card>
            <CardHeader style={{ textAlign: 'center' }}>
              <h4 style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                <FaSignInAlt />
                Login
              </h4>
            </CardHeader>
            <CardBody>
              {error && (
                <Alert className="error">
                  {error}
                </Alert>
              )}

              <form onSubmit={handleSubmit}>
                <FormGroup>
                  <Label htmlFor="username">Username</Label>
                  <div style={{ position: 'relative' }}>
                    <Input
                      type="text"
                      id="username"
                      name="username"
                      value={credentials.username}
                      onChange={handleChange}
                      required
                      style={{ paddingLeft: '3rem' }}
                    />
                    <FaUser style={{
                      position: 'absolute',
                      left: '1rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#6B7280'
                    }} />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="password">Password</Label>
                  <div style={{ position: 'relative' }}>
                    <Input
                      type="password"
                      id="password"
                      name="password"
                      value={credentials.password}
                      onChange={handleChange}
                      required
                      style={{ paddingLeft: '3rem' }}
                    />
                    <FaLock style={{
                      position: 'absolute',
                      left: '1rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#6B7280'
                    }} />
                  </div>
                </FormGroup>

                <PrimaryButton
                  type="submit"
                  disabled={loading}
                  style={{ width: '100%' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? 'Signing In...' : 'Sign In'}
                </PrimaryButton>
              </form>

              <hr style={{ 
                margin: '2rem 0',
                border: 'none',
                borderTop: '1px solid #E5E7EB'
              }} />

              <div style={{ textAlign: 'center' }}>
                <p style={{ margin: 0, color: '#6B7280' }}>
                  Don't have an account?{' '}
                  <Link 
                    to="/register" 
                    style={{ 
                      color: '#6B46C1', 
                      fontWeight: '600',
                      textDecoration: 'none'
                    }}
                  >
                    Register here
                  </Link>
                </p>
              </div>

              {/* Demo credentials hint */}
              <div style={{ 
                marginTop: '1.5rem',
                padding: '1rem',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))',
                borderRadius: '12px',
                borderLeft: '4px solid #10B981'
              }}>
                <small style={{ color: '#064E3B' }}>
                  <strong>Demo Admin Account:</strong><br />
                  Username: admin<br />
                  Password: password
                </small>
              </div>
            </CardBody>
          </Card>
        </motion.div>
      </div>
    </Container>
  );
};

export default LoginPage;