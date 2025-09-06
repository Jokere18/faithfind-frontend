import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUserPlus, FaUser, FaEnvelope, FaLock, FaCheck } from 'react-icons/fa';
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

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [passwordMatch, setPasswordMatch] = useState(true);
  const { register, loading, error, isAuthenticated, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    clearError();
  }, [clearError]);

  useEffect(() => {
    setPasswordMatch(
      formData.password === formData.confirmPassword || formData.confirmPassword === ''
    );
  }, [formData.password, formData.confirmPassword]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setPasswordMatch(false);
      return;
    }

    try {
      await register({
        username: formData.username,
        email: formData.email,
        password: formData.password
      });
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
          style={{ width: '100%', maxWidth: '450px' }}
        >
          <Card>
            <CardHeader style={{ textAlign: 'center' }}>
              <h4 style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                <FaUserPlus />
                Create Account
              </h4>
              <p style={{ margin: '0.5rem 0 0 0', color: '#6B7280', fontSize: '0.9rem' }}>
                Join the FaithFinds community ✝️
              </p>
            </CardHeader>
            <CardBody>
              {error && (
                <Alert className="error">
                  {error}
                </Alert>
              )}

              {!passwordMatch && (
                <Alert className="error">
                  Passwords do not match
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
                      value={formData.username}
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
                  <Label htmlFor="email">Email Address</Label>
                  <div style={{ position: 'relative' }}>
                    <Input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{ paddingLeft: '3rem' }}
                    />
                    <FaEnvelope style={{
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
                      value={formData.password}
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

                <FormGroup>
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div style={{ position: 'relative' }}>
                    <Input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      style={{ 
                        paddingLeft: '3rem',
                        borderColor: !passwordMatch ? '#EF4444' : undefined
                      }}
                    />
                    {passwordMatch && formData.confirmPassword ? (
                      <FaCheck style={{
                        position: 'absolute',
                        left: '1rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: '#10B981'
                      }} />
                    ) : (
                      <FaLock style={{
                        position: 'absolute',
                        left: '1rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: '#6B7280'
                      }} />
                    )}
                  </div>
                </FormGroup>

                <PrimaryButton
                  type="submit"
                  disabled={loading || !passwordMatch}
                  style={{ width: '100%' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </PrimaryButton>
              </form>

              <hr style={{ 
                margin: '2rem 0',
                border: 'none',
                borderTop: '1px solid #E5E7EB'
              }} />

              <div style={{ textAlign: 'center' }}>
                <p style={{ margin: 0, color: '#6B7280' }}>
                  Already have an account?{' '}
                  <Link 
                    to="/login" 
                    style={{ 
                      color: '#6B46C1', 
                      fontWeight: '600',
                      textDecoration: 'none'
                    }}
                  >
                    Sign in here
                  </Link>
                </p>
              </div>

              {/* Welcome message */}
              <div style={{ 
                marginTop: '1.5rem',
                padding: '1rem',
                background: 'linear-gradient(135deg, rgba(107, 70, 193, 0.1), rgba(124, 58, 237, 0.1))',
                borderRadius: '12px',
                borderLeft: '4px solid #6B46C1'
              }}>
                <small style={{ color: '#4C1D95' }}>
                  <strong>Welcome to FaithFinds! 🙏</strong><br />
                  "Come to me, all you who are weary and burdened, and I will give you rest." - Matthew 11:28
                </small>
              </div>
            </CardBody>
          </Card>
        </motion.div>
      </div>
    </Container>
  );
};

export default RegisterPage;