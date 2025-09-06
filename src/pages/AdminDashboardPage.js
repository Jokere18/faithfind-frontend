import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaCalendarAlt,
  FaClock,
  FaChartLine,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaUserShield,
  FaTasks,
  FaHandsHelping,
} from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";
import { adminAPI } from "../services/api";
import {
  Container,
  Card,
  CardHeader,
  CardBody,
  PrimaryButton,
  Alert,
} from "../styles/StyledComponents";

const AdminDashboardPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEvents: 0,
    totalVolunteerHours: 0,
    activeEvents: 0,
    recentRegistrations: 0,
    upcomingEvents: [],
  });
  const [recentEvents, setRecentEvents] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isAuthenticated && user?.is_admin) {
      fetchAdminData();
    }
  }, [isAuthenticated, user]);

  const fetchAdminData = async () => {
    try {
      setLoading(true);

      // Fetch admin stats
      const statsResponse = await adminAPI.getStats();
      setStats(statsResponse || {});

      // Fetch all events (limit to 5 most recent)
      const events = await adminAPI.getEvents();
      setRecentEvents(Array.isArray(events) ? events.slice(-5).reverse() : []);

      // No recent users endpoint, so clear list
      setRecentUsers([]);

      setError(null);
    } catch (err) {
      setError("Failed to load admin dashboard data");
      console.error("Admin dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm("Are you sure you want to delete this event?")) {
      return;
    }

    try {
      await adminAPI.deleteEvent(eventId);
      // Refresh the events list
      fetchAdminData();
    } catch (err) {
      setError("Failed to delete event");
      console.error("Delete event error:", err);
    }
  };

  // Check if user is admin
  if (!isAuthenticated || !user?.is_admin) {
    return (
      <Container>
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔒</div>
          <h3>Admin Access Required</h3>
          <p style={{ color: "#6B7280", marginBottom: "2rem" }}>
            You need administrator privileges to access this page.
          </p>
          <Link to="/dashboard">
            <PrimaryButton>Go to Dashboard</PrimaryButton>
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
          <p>Loading admin dashboard...</p>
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
        {/* Admin Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #DC2626, #EF4444)",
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
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
              }}
            >
              <FaUserShield />
              Admin Dashboard
            </h1>
            <p
              style={{
                fontSize: "1.1rem",
                opacity: 0.9,
                margin: 0,
              }}
            >
              Manage your church community with wisdom and care. "Shepherd God's
              flock" - 1 Peter 5:2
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
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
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
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1rem auto",
                  }}
                >
                  <FaUsers style={{ fontSize: "1.2rem", color: "white" }} />
                </div>
                <h3 style={{ margin: "0 0 0.5rem 0", color: "#064E3B" }}>
                  {stats.totalUsers || 0}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#047857",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                  }}
                >
                  Total Users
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
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1rem auto",
                  }}
                >
                  <FaCalendarAlt
                    style={{ fontSize: "1.2rem", color: "white" }}
                  />
                </div>
                <h3 style={{ margin: "0 0 0.5rem 0", color: "#4C1D95" }}>
                  {stats.totalEvents || 0}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#6B46C1",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                  }}
                >
                  Total Events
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
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1rem auto",
                  }}
                >
                  <FaClock style={{ fontSize: "1.2rem", color: "white" }} />
                </div>
                <h3 style={{ margin: "0 0 0.5rem 0", color: "#92400E" }}>
                  {stats.totalVolunteerHours || 0}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#D97706",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                  }}
                >
                  Volunteer Hours
                </p>
              </CardBody>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card
              style={{
                background:
                  "linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(37, 99, 235, 0.1))",
                borderLeft: "4px solid #3B82F6",
              }}
            >
              <CardBody style={{ textAlign: "center" }}>
                <div
                  style={{
                    background: "#3B82F6",
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1rem auto",
                  }}
                >
                  <FaChartLine style={{ fontSize: "1.2rem", color: "white" }} />
                </div>
                <h3 style={{ margin: "0 0 0.5rem 0", color: "#1E3A8A" }}>
                  {stats.activeEvents || 0}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#2563EB",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                  }}
                >
                  Active Events
                </p>
              </CardBody>
            </Card>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <Card style={{ marginBottom: "2rem" }}>
          <CardHeader>
            <h3
              style={{
                margin: 0,
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <FaTasks style={{ color: "#6B46C1" }} />
              Quick Actions
            </h3>
          </CardHeader>
          <CardBody>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "1rem",
              }}
            >
              <Link
                to="/admin/events/create"
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    padding: "1.5rem",
                    background:
                      "linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))",
                    borderRadius: "12px",
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    border: "2px solid transparent",
                    height: "100%",
                  }}
                >
                  <FaPlus
                    style={{
                      fontSize: "2rem",
                      color: "#10B981",
                      marginBottom: "0.5rem",
                    }}
                  />
                  <h5 style={{ margin: "0 0 0.5rem 0", color: "#064E3B" }}>
                    Create Event
                  </h5>
                  <p
                    style={{ margin: 0, fontSize: "0.9rem", color: "#047857" }}
                  >
                    Schedule a new church event
                  </p>
                </div>
              </Link>

              <Link to="/admin/events" style={{ textDecoration: "none" }}>
                <div
                  style={{
                    padding: "1.5rem",
                    background:
                      "linear-gradient(135deg, rgba(107, 70, 193, 0.1), rgba(124, 58, 237, 0.1))",
                    borderRadius: "12px",
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    border: "2px solid transparent",
                    height: "100%",
                  }}
                >
                  <FaCalendarAlt
                    style={{
                      fontSize: "2rem",
                      color: "#6B46C1",
                      marginBottom: "0.5rem",
                    }}
                  />
                  <h5 style={{ margin: "0 0 0.5rem 0", color: "#4C1D95" }}>
                    Manage Events
                  </h5>
                  <p
                    style={{ margin: 0, fontSize: "0.9rem", color: "#6B46C1" }}
                  >
                    View and edit all events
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
                  transition: "all 0.2s",
                  border: "2px solid transparent",
                  height: "100%",
                }}
              >
                <FaHandsHelping
                  style={{
                    fontSize: "2rem",
                    color: "#F59E0B",
                    marginBottom: "0.5rem",
                  }}
                />
                <h5 style={{ margin: "0 0 0.5rem 0", color: "#92400E" }}>
                  Volunteer Hours
                </h5>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#D97706" }}>
                  Track community service
                </p>
              </div>

              <div
                style={{
                  padding: "1.5rem",
                  background:
                    "linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(37, 99, 235, 0.1))",
                  borderRadius: "12px",
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  border: "2px solid transparent",
                  height: "100%",
                }}
              >
                <FaUsers
                  style={{
                    fontSize: "2rem",
                    color: "#3B82F6",
                    marginBottom: "0.5rem",
                  }}
                />
                <h5 style={{ margin: "0 0 0.5rem 0", color: "#1E3A8A" }}>
                  Manage Users
                </h5>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#2563EB" }}>
                  View community members
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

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
          {/* Recent Events */}
          <Card>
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
                  <FaCalendarAlt style={{ color: "#6B46C1" }} />
                  Recent Events
                </h3>
                <Link to="/admin/events">
                  <PrimaryButton
                    style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}
                  >
                    View All
                  </PrimaryButton>
                </Link>
              </div>
            </CardHeader>
            <CardBody>
              {recentEvents.length === 0 ? (
                <div style={{ textAlign: "center", padding: "2rem 0" }}>
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
                    📅
                  </div>
                  <h4 style={{ marginBottom: "0.5rem" }}>No events yet</h4>
                  <p style={{ color: "#6B7280", marginBottom: "1.5rem" }}>
                    Create your first event to get started.
                  </p>
                  <Link to="/admin/events/create">
                    <PrimaryButton>Create Event</PrimaryButton>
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
                  {recentEvents.map((event, index) => (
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
                          background: "#F9FAFB",
                          borderRadius: "12px",
                          borderLeft: "4px solid #6B46C1",
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <h5
                            style={{ margin: "0 0 0.5rem 0", color: "#374151" }}
                          >
                            {event.name}
                          </h5>
                          <div
                            style={{
                              color: "#6B7280",
                              fontSize: "0.9rem",
                            }}
                          >
                            📅 {formatDate(event.date)}
                            {event.location && (
                              <span style={{ marginLeft: "1rem" }}>
                                📍 {event.location}
                              </span>
                            )}
                          </div>
                        </div>
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                          <Link to={`/events/${event.id}`}>
                            <button
                              style={{
                                padding: "0.5rem",
                                background: "#6B46C1",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <FaEye />
                            </button>
                          </Link>
                          <Link to={`/admin/events/${event.id}/edit`}>
                            <button
                              style={{
                                padding: "0.5rem",
                                background: "#F59E0B",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <FaEdit />
                            </button>
                          </Link>
                          <button
                            onClick={() => handleDeleteEvent(event.id)}
                            style={{
                              padding: "0.5rem",
                              background: "#EF4444",
                              color: "white",
                              border: "none",
                              borderRadius: "6px",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>

          {/* System Info */}
          <div>
            <Card style={{ marginBottom: "2rem" }}>
              <CardHeader>
                <h4 style={{ margin: 0 }}>System Overview</h4>
              </CardHeader>
              <CardBody>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <div
                    style={{
                      padding: "0.75rem",
                      background:
                        "linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))",
                      borderRadius: "8px",
                      borderLeft: "3px solid #10B981",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span style={{ fontWeight: "500", color: "#064E3B" }}>
                        Active Users
                      </span>
                      <span style={{ color: "#047857", fontWeight: "600" }}>
                        {stats.totalUsers || 0}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "0.75rem",
                      background:
                        "linear-gradient(135deg, rgba(107, 70, 193, 0.1), rgba(124, 58, 237, 0.1))",
                      borderRadius: "8px",
                      borderLeft: "3px solid #6B46C1",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span style={{ fontWeight: "500", color: "#4C1D95" }}>
                        This Month
                      </span>
                      <span style={{ color: "#6B46C1", fontWeight: "600" }}>
                        {stats.recentRegistrations || 0} new
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "0.75rem",
                      background:
                        "linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.1))",
                      borderRadius: "8px",
                      borderLeft: "3px solid #F59E0B",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span style={{ fontWeight: "500", color: "#92400E" }}>
                        Service Hours
                      </span>
                      <span style={{ color: "#D97706", fontWeight: "600" }}>
                        {stats.totalVolunteerHours || 0}h
                      </span>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Admin Prayer */}
            <Card>
              <CardBody style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🙏</div>
                <blockquote
                  style={{
                    fontStyle: "italic",
                    color: "#6B7280",
                    margin: "0 0 1rem 0",
                    fontSize: "0.9rem",
                    lineHeight: 1.5,
                  }}
                >
                  "Be shepherds of God's flock that is under your care, watching
                  over them—not because you must, but because you are willing,
                  as God wants you to be."
                </blockquote>
                <cite
                  style={{
                    color: "#6B46C1",
                    fontWeight: "600",
                    fontSize: "0.8rem",
                  }}
                >
                  - 1 Peter 5:2
                </cite>
              </CardBody>
            </Card>
          </div>
        </div>
      </motion.div>
    </Container>
  );
};

export default AdminDashboardPage;
