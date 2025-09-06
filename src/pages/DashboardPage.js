import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUser,
  FaCalendarCheck,
  FaClock,
  FaHeart,
  FaEdit,
  FaPlus,
  FaCalendarAlt,
  FaTrophy,
  FaHandsHelping,
} from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";
import { dashboardAPI } from "../services/api";
import {
  Container,
  Card,
  CardHeader,
  CardBody,
  PrimaryButton,
  Alert,
} from "../styles/StyledComponents";

const DashboardPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [dashboardData, setDashboardData] = useState({
    registeredEvents: [],
    volunteerHours: 0,
    upcomingEvents: [],
    recentActivity: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const data = await dashboardAPI.getDashboardData();
      setDashboardData({
        registeredEvents: data.registeredEvents || [],
        volunteerHours: data.volunteerHours || 0,
        upcomingEvents: data.upcomingEvents || [],
        recentActivity: data.recentActivity || [],
      });
      setError(null);
    } catch (err) {
      setError("Failed to load dashboard data");
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return "";
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  if (!isAuthenticated) {
    return (
      <Container>
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔒</div>
          <h3>Please log in to view your dashboard</h3>
          <p style={{ color: "#6B7280", marginBottom: "2rem" }}>
            Access your personal church community dashboard.
          </p>
          <Link to="/login">
            <PrimaryButton>Log In</PrimaryButton>
          </Link>
        </div>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container>
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🔄</div>
          <p>Loading your dashboard...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Welcome Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #6B46C1, #7C3AED)",
            borderRadius: "20px",
            padding: "2.5rem",
            marginBottom: "2rem",
            color: "white",
            textAlign: "center",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1
              style={{
                fontSize: "2.5rem",
                marginBottom: "0.5rem",
                fontWeight: "700",
              }}
            >
              {getGreeting()}, {user?.username}! 🙏
            </h1>
            <p
              style={{
                fontSize: "1.1rem",
                opacity: 0.9,
                margin: 0,
              }}
            >
              Welcome to your FaithFinds dashboard. May God bless your journey
              with us.
            </p>
          </motion.div>
        </div>

        {error && (
          <Alert className="error" style={{ marginBottom: "2rem" }}>
            {error}
          </Alert>
        )}

        {/* Stats Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card
              style={{
                background:
                  "linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))",
                borderLeft: "4px solid #10B981",
              }}
            >
              <CardBody style={{ textAlign: "center" }}>
                <div
                  style={{
                    background: "#10B981",
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1rem auto",
                  }}
                >
                  <FaCalendarCheck
                    style={{ fontSize: "1.5rem", color: "white" }}
                  />
                </div>
                <h3 style={{ margin: "0 0 0.5rem 0", color: "#064E3B" }}>
                  {dashboardData.registeredEvents.length}
                </h3>
                <p style={{ margin: 0, color: "#047857", fontWeight: "600" }}>
                  Registered Events
                </p>
              </CardBody>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card
              style={{
                background:
                  "linear-gradient(135deg, rgba(107, 70, 193, 0.1), rgba(124, 58, 237, 0.1))",
                borderLeft: "4px solid #6B46C1",
              }}
            >
              <CardBody style={{ textAlign: "center" }}>
                <div
                  style={{
                    background: "#6B46C1",
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1rem auto",
                  }}
                >
                  <FaClock style={{ fontSize: "1.5rem", color: "white" }} />
                </div>
                <h3 style={{ margin: "0 0 0.5rem 0", color: "#4C1D95" }}>
                  {dashboardData.volunteerHours}
                </h3>
                <p style={{ margin: 0, color: "#6B46C1", fontWeight: "600" }}>
                  Volunteer Hours
                </p>
              </CardBody>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card
              style={{
                background:
                  "linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.1))",
                borderLeft: "4px solid #F59E0B",
              }}
            >
              <CardBody style={{ textAlign: "center" }}>
                <div
                  style={{
                    background: "#F59E0B",
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1rem auto",
                  }}
                >
                  <FaHeart style={{ fontSize: "1.5rem", color: "white" }} />
                </div>
                <h3 style={{ margin: "0 0 0.5rem 0", color: "#92400E" }}>
                  Active
                </h3>
                <p style={{ margin: 0, color: "#D97706", fontWeight: "600" }}>
                  Community Member
                </p>
              </CardBody>
            </Card>
          </motion.div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "2rem",
            "@media (max-width: 768px)": {
              gridTemplateColumns: "1fr",
            },
          }}
        >
          {/* Main Content */}
          <div>
            {/* My Registered Events */}
            <Card style={{ marginBottom: "2rem" }}>
              <CardHeader>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <FaCalendarCheck style={{ color: "#6B46C1" }} />
                    My Registered Events
                  </h3>
                  <Link to="/events">
                    <PrimaryButton
                      style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}
                    >
                      <FaPlus style={{ marginRight: "0.5rem" }} />
                      Find More Events
                    </PrimaryButton>
                  </Link>
                </div>
              </CardHeader>
              <CardBody>
                {dashboardData.registeredEvents.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "2rem 0" }}>
                    <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
                      📅
                    </div>
                    <h4 style={{ marginBottom: "0.5rem" }}>
                      No events registered yet
                    </h4>
                    <p style={{ color: "#6B7280", marginBottom: "1.5rem" }}>
                      Discover upcoming events and join our community
                      gatherings.
                    </p>
                    <Link to="/events">
                      <PrimaryButton>Browse Events</PrimaryButton>
                    </Link>
                  </div>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "1rem",
                    }}
                  >
                    {dashboardData.registeredEvents.map((event, index) => (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "1rem",
                            background:
                              "linear-gradient(135deg, rgba(107, 70, 193, 0.05), rgba(124, 58, 237, 0.05))",
                            borderRadius: "12px",
                            borderLeft: "4px solid #6B46C1",
                          }}
                        >
                          <div>
                            <h5
                              style={{
                                margin: "0 0 0.5rem 0",
                                color: "#374151",
                              }}
                            >
                              {event.name}
                            </h5>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "1rem",
                                color: "#6B7280",
                                fontSize: "0.9rem",
                              }}
                            >
                              <span>📅 {formatDate(event.date)}</span>
                              {event.time && (
                                <span>🕐 {formatTime(event.time)}</span>
                              )}
                              {event.location && (
                                <span>📍 {event.location}</span>
                              )}
                            </div>
                          </div>
                          <Link to={`/events/${event.id}`}>
                            <PrimaryButton
                              style={{
                                padding: "0.5rem 1rem",
                                fontSize: "0.8rem",
                              }}
                            >
                              View Details
                            </PrimaryButton>
                          </Link>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <h3
                  style={{
                    margin: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <FaHandsHelping style={{ color: "#6B46C1" }} />
                  Quick Actions
                </h3>
              </CardHeader>
              <CardBody>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "1rem",
                  }}
                >
                  <Link to="/events" style={{ textDecoration: "none" }}>
                    <div
                      style={{
                        padding: "1.5rem",
                        background:
                          "linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))",
                        borderRadius: "12px",
                        textAlign: "center",
                        cursor: "pointer",
                        transition: "transform 0.2s",
                        border: "2px solid transparent",
                      }}
                    >
                      <FaCalendarAlt
                        style={{
                          fontSize: "2rem",
                          color: "#10B981",
                          marginBottom: "0.5rem",
                        }}
                      />
                      <h5 style={{ margin: "0 0 0.5rem 0", color: "#064E3B" }}>
                        Browse Events
                      </h5>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.9rem",
                          color: "#047857",
                        }}
                      >
                        Find upcoming church events
                      </p>
                    </div>
                  </Link>

                  <div
                    style={{
                      padding: "1.5rem",
                      background:
                        "linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.1))",
                      borderRadius: "12px",
                      textAlign: "center",
                      cursor: "pointer",
                      transition: "transform 0.2s",
                      border: "2px solid transparent",
                    }}
                  >
                    <FaTrophy
                      style={{
                        fontSize: "2rem",
                        color: "#F59E0B",
                        marginBottom: "0.5rem",
                      }}
                    />
                    <h5 style={{ margin: "0 0 0.5rem 0", color: "#92400E" }}>
                      Volunteer
                    </h5>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.9rem",
                        color: "#D97706",
                      }}
                    >
                      Log your volunteer hours
                    </p>
                  </div>

                  <div
                    style={{
                      padding: "1.5rem",
                      background:
                        "linear-gradient(135deg, rgba(107, 70, 193, 0.1), rgba(124, 58, 237, 0.1))",
                      borderRadius: "12px",
                      textAlign: "center",
                      cursor: "pointer",
                      transition: "transform 0.2s",
                      border: "2px solid transparent",
                    }}
                  >
                    <FaEdit
                      style={{
                        fontSize: "2rem",
                        color: "#6B46C1",
                        marginBottom: "0.5rem",
                      }}
                    />
                    <h5 style={{ margin: "0 0 0.5rem 0", color: "#4C1D95" }}>
                      Update Profile
                    </h5>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.9rem",
                        color: "#6B46C1",
                      }}
                    >
                      Edit your information
                    </p>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            {/* Upcoming Events */}
            <Card style={{ marginBottom: "2rem" }}>
              <CardHeader>
                <h4 style={{ margin: 0 }}>Upcoming Events</h4>
              </CardHeader>
              <CardBody>
                {dashboardData.upcomingEvents.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "1rem 0" }}>
                    <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
                      📅
                    </div>
                    <p
                      style={{
                        color: "#6B7280",
                        margin: 0,
                        fontSize: "0.9rem",
                      }}
                    >
                      No upcoming events
                    </p>
                  </div>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "1rem",
                    }}
                  >
                    {dashboardData.upcomingEvents.map((event) => (
                      <Link
                        key={event.id}
                        to={`/events/${event.id}`}
                        style={{ textDecoration: "none", color: "inherit" }}
                      >
                        <div
                          style={{
                            padding: "0.75rem",
                            background: "#F9FAFB",
                            borderRadius: "8px",
                            borderLeft: "3px solid #6B46C1",
                          }}
                        >
                          <h6
                            style={{
                              margin: "0 0 0.25rem 0",
                              fontSize: "0.9rem",
                            }}
                          >
                            {event.name}
                          </h6>
                          <p
                            style={{
                              margin: 0,
                              fontSize: "0.8rem",
                              color: "#6B7280",
                            }}
                          >
                            {formatDate(event.date)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>

            {/* Inspiration */}
            <Card>
              <CardBody style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>✨</div>
                <blockquote
                  style={{
                    fontStyle: "italic",
                    color: "#6B7280",
                    margin: "0 0 1rem 0",
                    fontSize: "0.9rem",
                    lineHeight: 1.5,
                  }}
                >
                  "Therefore encourage one another and build each other up, just
                  as in fact you are doing."
                </blockquote>
                <cite
                  style={{
                    color: "#6B46C1",
                    fontWeight: "600",
                    fontSize: "0.8rem",
                  }}
                >
                  - 1 Thessalonians 5:11
                </cite>
              </CardBody>
            </Card>
          </div>
        </div>
      </motion.div>
    </Container>
  );
};

export default DashboardPage;
