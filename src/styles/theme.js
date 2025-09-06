export const theme = {
  colors: {
    // Church-Themed Color Palette
    primary: '#6B46C1',        // Royal Purple
    secondary: '#7C3AED',      // Deep Violet
    accent: '#D4A574',         // Warm Gold
    success: '#10B981',        // Emerald Green
    warning: '#F59E0B',        // Golden Yellow
    danger: '#EF4444',         // Warm Red
    info: '#06B6D4',           // Sky Blue
    
    // Church Background Colors
    bgPrimary: '#FEFBF3',      // Warm Cream
    bgSecondary: '#F8F6F0',    // Light Cream
    bgCard: '#FFFFFF',         // Pure White
    bgAccent: '#F3F0FF',       // Light Purple
    
    // Text Colors
    textPrimary: '#1F2937',    // Dark Gray
    textSecondary: '#4B5563',  // Medium Gray
    textMuted: '#6B7280',      // Light Gray
    textLight: '#FFFFFF',      // White
  },
  
  shadows: {
    sm: '0 1px 3px rgba(107, 70, 193, 0.1)',
    md: '0 4px 12px rgba(107, 70, 193, 0.15)',
    lg: '0 8px 25px rgba(107, 70, 193, 0.2)',
    church: '0 8px 32px rgba(212, 165, 116, 0.3)',
  },
  
  radius: {
    sm: '6px',
    md: '12px',
    lg: '18px',
    xl: '24px',
  },
  
  fonts: {
    heading: "'Playfair Display', serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  
  gradients: {
    primary: 'linear-gradient(135deg, #6B46C1 0%, #7C3AED 100%)',
    hero: 'linear-gradient(135deg, #6B46C1 0%, #7C3AED 50%, #5B21B6 100%)',
    card: 'linear-gradient(135deg, #F3F0FF 0%, rgba(255, 255, 255, 0.8) 100%)',
    button: 'linear-gradient(135deg, #6B46C1 0%, #7C3AED 100%)',
    accent: 'linear-gradient(45deg, #D4A574, #F59E0B)',
  },
  
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1200px',
  },
};