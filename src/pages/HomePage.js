import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHeart,
  FaCalendarAlt,
  FaHandsHelping,
  FaPeopleCarry,
  FaQuoteLeft,
  FaArrowRight,
  FaCheckCircle,
  FaPlus,
} from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";
import {
  Container,
  HeroSection,
  HeroContent,
  Card,
  CardBody,
  Grid,
  GridItem,
  PrimaryButton,
  SecondaryButton,
  SuccessButton,
  ChurchDecoration,
} from "../styles/StyledComponents";
import styled, { keyframes } from "styled-components";
// Animated Cross SVG
const CrossBackground = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 0;
  pointer-events: none;
  opacity: 0.1;
  svg {
    width: 300px;
    height: 300px;
    position: absolute;
    top: 10vh;
    left: 50vw;
    transform: translateX(-50%);
    filter: blur(1px);
  }
`;

// Rays of Light Animation
const rays = keyframes`
  0% { opacity: 0.7; transform: scale(1) rotate(0deg); }
  50% { opacity: 1; transform: scale(1.05) rotate(3deg); }
  100% { opacity: 0.7; transform: scale(1) rotate(0deg); }
`;
const Rays = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 1;
  svg {
    width: 100vw;
    height: 100vh;
    animation: ${rays} 6s ease-in-out infinite;
    opacity: 0.12;
  }
`;

// Scripture Quote
const Scripture = styled(motion.blockquote)`
  font-size: 1.3rem;
  font-style: italic;
  color: #6b4f1d;
  background: rgba(255, 255, 255, 0.7);
  border-left: 5px solid #d4a574;
  margin: 2rem auto 2.5rem auto;
  padding: 1.5rem 2rem 1.5rem 1.5rem;
  max-width: 600px;
  box-shadow: 0 4px 24px 0 rgba(212, 165, 116, 0.08);
  border-radius: 0.5rem;
  z-index: 2;
  position: relative;
`;

const HomePage = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: <FaCalendarAlt size={48} />,
      title: "🕊️ Discover Events",
      description:
        "Find worship services, Bible studies, fellowship opportunities, and community events that match your interests and strengthen your faith journey.",
      keywords: "Connect • Worship • Learn",
    },
    {
      icon: <FaHandsHelping size={48} />,
      title: "🤝 Volunteer & Serve",
      description:
        "Make a meaningful difference in your community by volunteering for service opportunities and tracking your impact for God's kingdom.",
      keywords: "Serve • Love • Impact",
    },
    {
      icon: <FaPeopleCarry size={48} />,
      title: "🌟 Connect & Grow",
      description:
        "Build lasting relationships with fellow believers and track your spiritual journey through meaningful community involvement and fellowship.",
      keywords: "Fellowship • Growth • Community",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <Container style={{ position: "relative", zIndex: 2 }}>
      {/* Animated Cross Background */}
      <CrossBackground
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <svg viewBox="0 0 200 200" fill="none">
          <rect x="90" y="30" width="20" height="140" rx="10" fill="#D4A574" />
          <rect x="30" y="90" width="140" height="20" rx="10" fill="#D4A574" />
        </svg>
      </CrossBackground>
      {/* Animated Rays of Light */}
      <Rays>
        <svg viewBox="0 0 1200 800">
          <g stroke="#D4A574" strokeWidth="8" strokeLinecap="round">
            <line x1="600" y1="0" x2="600" y2="120" />
            <line x1="600" y1="800" x2="600" y2="680" />
            <line x1="0" y1="400" x2="120" y2="400" />
            <line x1="1200" y1="400" x2="1080" y2="400" />
            <line x1="200" y1="200" x2="300" y2="300" />
            <line x1="1000" y1="200" x2="900" y2="300" />
            <line x1="200" y1="600" x2="300" y2="500" />
            <line x1="1000" y1="600" x2="900" y2="500" />
          </g>
        </svg>
      </Rays>
      {/* Hero Section */}
      <HeroSection
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ position: "relative", zIndex: 2 }}
      >
        <HeroContent>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ marginBottom: "2rem" }}
          >
            <FaHeart
              size={64}
              style={{
                color: "#D4A574",
                filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))",
              }}
            />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Welcome to FaithFinds
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            ✨ Discover meaningful ways to connect, serve, and grow in your
            faith community ✨
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              color: "#6B7280",
              fontSize: "1.25rem",
              marginBottom: "2rem",
            }}
          >
            Welcome to FaithFinds — a place to discover, connect, and serve in
            your faith community.
          </motion.p>
          {/* Scripture Quote */}
          <Scripture
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            <FaQuoteLeft
              style={{
                color: "#D4A574",
                marginRight: 8,
                fontSize: "1.5rem",
                verticalAlign: "middle",
              }}
            />
            "Let your light shine before others, that they may see your good
            deeds and glorify your Father in heaven."
            <br />
            <span
              style={{
                fontSize: "1rem",
                color: "#A67C52",
                fontWeight: 500,
                marginLeft: 8,
              }}
            >
              — Matthew 5:16
            </span>
          </Scripture>
          <motion.div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
                    az group create --name FaithFindsGroup --location eastus
            az appservice plan create --name FaithFindsPlan --resource-group FaithFindsGroup --sku FREE
            az webapp create --resource-group FaithFindsGroup --plan FaithFindsPlan --name faithfinds-backend --runtime "PYTHON|3.9"    {!isAuthenticated ? (
              <>
                <SecondaryButton
                  as={Link}
                  to="/register"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaPlus style={{ marginRight: "0.5rem" }} />
                  Get Started
                </SecondaryButton>
                <PrimaryButton
                  as={Link}
                  to="/events"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaHeart style={{ marginRight: "0.5rem" }} />
                  Browse Events
                </PrimaryButton>
              </>
            ) : (
              <SecondaryButton
                as={Link}
                to="/dashboard"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaArrowRight style={{ marginRight: "0.5rem" }} />
                Go to Dashboard
              </SecondaryButton>
            )}
          </motion.div>
        </HeroContent>
      </HeroSection>

      {/* Features Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Grid>
          {features.map((feature, index) => (
            <GridItem key={index}>
              <motion.div variants={itemVariants}>
                <Card
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                    transition: { duration: 0.3 },
                  }}
                  style={{ height: "100%", textAlign: "center" }}
                >
                  <CardBody>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                      style={{
                        marginBottom: "1.5rem",
                        color: "#6B46C1",
                      }}
                    >
                      {feature.icon}
                    </motion.div>
                    <h5 style={{ marginBottom: "1rem" }}>{feature.title}</h5>
                    <p
                      style={{
                        marginBottom: "1.5rem",
                        color: "#4B5563",
                        lineHeight: "1.6",
                      }}
                    >
                      {feature.description}
                    </p>
                    <small
                      style={{
                        color: "#6B7280",
                        fontWeight: "500",
                      }}
                    >
                      {feature.keywords}
                    </small>
                  </CardBody>
                </Card>
              </motion.div>
            </GridItem>
          ))}
        </Grid>
      </motion.div>

      {/* Call to Action Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "2rem",
          margin: "3rem 0",
        }}
      >
        {/* Events Card */}
        <Card>
          <div
            style={{
              background:
                "linear-gradient(135deg, #F3F0FF 0%, rgba(255, 255, 255, 0.8) 100%)",
              padding: "1.5rem",
              borderRadius: "18px 18px 0 0",
            }}
          >
            <h5
              style={{
                margin: 0,
                color: "#6B46C1",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <FaCalendarAlt />
              📅 Upcoming Events
            </h5>
          </div>
          <CardBody>
            <p
              style={{
                color: "#6B7280",
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <FaQuoteLeft style={{ color: "#D4A574" }} />
              "For where two or three gather in my name, there am I with them."
              - Matthew 18:20
            </p>
            <p style={{ marginBottom: "1.5rem" }}>
              Join us for these upcoming events and opportunities to connect
              with your faith community and grow together in Christ.
            </p>
            <PrimaryButton
              as={Link}
              to="/events"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaArrowRight style={{ marginRight: "0.5rem" }} />
              View All Events
            </PrimaryButton>
          </CardBody>
        </Card>

        {/* Get Involved Card */}
        <Card
          style={{
            background:
              "linear-gradient(135deg, #F3F0FF 0%, rgba(255, 255, 255, 0.9) 100%)",
          }}
        >
          <div
            style={{
              background:
                "linear-gradient(135deg, #F3F0FF 0%, rgba(255, 255, 255, 0.8) 100%)",
              padding: "1.5rem",
              borderRadius: "18px 18px 0 0",
            }}
          >
            <h5
              style={{
                margin: 0,
                color: "#EF4444",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <FaHeart />
              🙏 Get Involved
            </h5>
          </div>
          <CardBody>
            <p style={{ marginBottom: "1.5rem" }}>
              Ready to make a difference in God's kingdom? Start by creating an
              account and exploring the many ways you can serve and connect.
            </p>
            {!isAuthenticated ? (
              <div>
                <SuccessButton
                  as={Link}
                  to="/register"
                  style={{ marginBottom: "0.5rem", width: "100%" }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaPlus style={{ marginRight: "0.5rem" }} />
                  Join Our Community
                </SuccessButton>
                <br />
                <small style={{ color: "#6B7280" }}>
                  ✨ Begin your journey of faith and service
                </small>
              </div>
            ) : (
              <p
                style={{
                  color: "#10B981",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <FaCheckCircle />
                Welcome to the community!
              </p>
            )}
          </CardBody>
        </Card>
      </motion.div>

      {/* Scripture Quote */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        style={{
          textAlign: "center",
          margin: "3rem 0",
        }}
      >
        <ChurchDecoration />
        <h3
          style={{
            color: "#6B46C1",
            margin: "2rem 0",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          "Come to me, all you who are weary and burdened, and I will give you
          rest."
        </h3>
        <p style={{ color: "#6B7280" }}>- Matthew 11:28</p>
      </motion.div>

      <style jsx>{`
        @media (max-width: 768px) {
          .grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Container>
  );
};

export default HomePage;
