import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
  FaUserCheck,
  FaInfoCircle,
  FaHeart,
} from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";
import { eventsAPI } from "../services/api";
import {
  Container,
  Card,
  CardHeader,
  CardBody,
  PrimaryButton,
  Alert,
} from "../styles/StyledComponents";

const EventDetailPage = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [registering, setRegistering] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      setLoading(true);
      const event = await eventsAPI.getEvent(id);
      setEvent(event);

      // Check if user is already registered (if logged in)
      if (isAuthenticated && user) {
        checkRegistrationStatus();
      }

      setError(null);
    } catch (err) {
      setError("Failed to load event details");
      console.error("Error fetching event:", err);
    } finally {
      setLoading(false);
    }
  };

  const checkRegistrationStatus = async () => {
    try {
      // This would require an API endpoint to check registration status
      // For now, we'll assume the user is not registered
      setIsRegistered(false);
    } catch (err) {
      console.error("Error checking registration status:", err);
    }
  };

  const handleRegister = async () => {
    if (!isAuthenticated) {
      // Redirect to login if not authenticated
      return;
    }

    try {
      setRegistering(true);
      await eventsAPI.registerForEvent(id);
      setIsRegistered(true);
      setError(null);
      // Optionally refresh event data to update registration count
      await fetchEventDetails();
    } catch (err) {
      setError("Failed to register for event");
      console.error("Error registering for event:", err);
    } finally {
      setRegistering(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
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

  const isUpcoming = (dateString) => {
    const eventDate = new Date(dateString);
    const today = new Date();
    return eventDate >= today;
  };

  if (loading) {
    return (
      <Container>
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🔄</div>
          <p>Loading event details...</p>
        </div>
      </Container>
    );
  }

  if (error && !event) {
    return (
      <Container>
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <Alert className="error" style={{ marginBottom: "2rem" }}>
            {error}
          </Alert>
          <Link to="/events">
            <PrimaryButton>
              <FaArrowLeft style={{ marginRight: "0.5rem" }} />
              Back to Events
            </PrimaryButton>
          </Link>
        </div>
      </Container>
    );
  }

  if (!event) {
    return (
      <Container>
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>❓</div>
          <h3>Event not found</h3>
          <p style={{ color: "#6B7280", marginBottom: "2rem" }}>
            The event you're looking for doesn't exist.
          </p>
          <Link to="/events">
            <PrimaryButton>
              <FaArrowLeft style={{ marginRight: "0.5rem" }} />
              Back to Events
            </PrimaryButton>
          </Link>
        </div>
      </Container>
    );
  }

  const upcoming = isUpcoming(event.date);

  return (
    <Container>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Back Button */}
        <div style={{ marginBottom: "2rem" }}>
          <Link
            to="/events"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "#6B46C1",
              textDecoration: "none",
              fontWeight: "500",
              transition: "color 0.2s",
            }}
          >
            <FaArrowLeft />
            Back to Events
          </Link>
        </div>

        {/* Event Header */}
        <Card style={{ marginBottom: "2rem" }}>
          <CardHeader
            style={{
              background: upcoming
                ? "linear-gradient(135deg, #6B46C1, #7C3AED)"
                : "linear-gradient(135deg, #6B7280, #4B5563)",
              color: "white",
              textAlign: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
                marginBottom: "0.5rem",
              }}
            >
              <h1 style={{ margin: 0, fontSize: "2.5rem" }}>{event.name}</h1>
              {upcoming && (
                <span
                  style={{
                    padding: "0.5rem 1rem",
                    background: "rgba(255, 255, 255, 0.2)",
                    borderRadius: "20px",
                    fontSize: "0.9rem",
                    fontWeight: "600",
                  }}
                >
                  Upcoming ✨
                </span>
              )}
            </div>
            <p
              style={{
                margin: 0,
                opacity: 0.9,
                fontSize: "1.1rem",
              }}
            >
              {formatDate(event.date)} at {formatTime(event.time)}
            </p>
          </CardHeader>
        </Card>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: "2rem",
            "@media (max-width: 768px)": {
              gridTemplateColumns: "1fr",
            },
          }}
        >
          {/* Main Content */}
          <div>
            {/* Event Details */}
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
                  <FaInfoCircle style={{ color: "#6B46C1" }} />
                  Event Details
                </h3>
              </CardHeader>
              <CardBody>
                <div
                  style={{
                    display: "grid",
                    gap: "1.5rem",
                  }}
                >
                  <div>
                    <h4 style={{ marginBottom: "0.5rem", color: "#374151" }}>
                      Description
                    </h4>
                    <p
                      style={{
                        color: "#6B7280",
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
                      {event.description}
                    </p>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(200px, 1fr))",
                      gap: "1rem",
                      marginTop: "1rem",
                    }}
                  >
                    <div
                      style={{
                        padding: "1rem",
                        background:
                          "linear-gradient(135deg, rgba(107, 70, 193, 0.1), rgba(124, 58, 237, 0.1))",
                        borderRadius: "12px",
                        borderLeft: "4px solid #6B46C1",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          marginBottom: "0.5rem",
                        }}
                      >
                        <FaCalendarAlt style={{ color: "#6B46C1" }} />
                        <strong>Date</strong>
                      </div>
                      <p style={{ margin: 0, color: "#4C1D95" }}>
                        {formatDate(event.date)}
                      </p>
                    </div>

                    {event.time && (
                      <div
                        style={{
                          padding: "1rem",
                          background:
                            "linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))",
                          borderRadius: "12px",
                          borderLeft: "4px solid #10B981",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            marginBottom: "0.5rem",
                          }}
                        >
                          <FaClock style={{ color: "#10B981" }} />
                          <strong>Time</strong>
                        </div>
                        <p style={{ margin: 0, color: "#064E3B" }}>
                          {formatTime(event.time)}
                        </p>
                      </div>
                    )}

                    {event.location && (
                      <div
                        style={{
                          padding: "1rem",
                          background:
                            "linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.1))",
                          borderRadius: "12px",
                          borderLeft: "4px solid #F59E0B",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            marginBottom: "0.5rem",
                          }}
                        >
                          <FaMapMarkerAlt style={{ color: "#F59E0B" }} />
                          <strong>Location</strong>
                        </div>
                        <p style={{ margin: 0, color: "#92400E" }}>
                          {event.location}
                        </p>
                      </div>
                    )}

                    {event.capacity && (
                      <div
                        style={{
                          padding: "1rem",
                          background:
                            "linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.1))",
                          borderRadius: "12px",
                          borderLeft: "4px solid #EF4444",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            marginBottom: "0.5rem",
                          }}
                        >
                          <FaUsers style={{ color: "#EF4444" }} />
                          <strong>Capacity</strong>
                        </div>
                        <p style={{ margin: 0, color: "#991B1B" }}>
                          {event.capacity} people
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            {/* Registration Card */}
            {upcoming && (
              <Card style={{ marginBottom: "2rem" }}>
                <CardHeader>
                  <h4
                    style={{
                      margin: 0,
                      textAlign: "center",
                    }}
                  >
                    {isRegistered ? "You're Registered! 🎉" : "Join This Event"}
                  </h4>
                </CardHeader>
                <CardBody style={{ textAlign: "center" }}>
                  {error && (
                    <Alert className="error" style={{ marginBottom: "1rem" }}>
                      {error}
                    </Alert>
                  )}

                  {!isAuthenticated ? (
                    <>
                      <p style={{ color: "#6B7280", marginBottom: "1.5rem" }}>
                        Please log in to register for this event.
                      </p>
                      <Link to="/login">
                        <PrimaryButton style={{ width: "100%" }}>
                          Log In to Register
                        </PrimaryButton>
                      </Link>
                    </>
                  ) : isRegistered ? (
                    <>
                      <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
                        ✅
                      </div>
                      <p
                        style={{
                          color: "#10B981",
                          fontWeight: "600",
                          marginBottom: "1rem",
                        }}
                      >
                        You're all set!
                      </p>
                      <p style={{ color: "#6B7280", fontSize: "0.9rem" }}>
                        We look forward to seeing you there! 🙏
                      </p>
                    </>
                  ) : (
                    <>
                      <p style={{ color: "#6B7280", marginBottom: "1.5rem" }}>
                        Be part of this spiritual gathering and connect with our
                        community.
                      </p>
                      <PrimaryButton
                        onClick={handleRegister}
                        disabled={registering}
                        style={{ width: "100%" }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {registering ? (
                          "Registering..."
                        ) : (
                          <>
                            <FaUserCheck style={{ marginRight: "0.5rem" }} />
                            Register Now
                          </>
                        )}
                      </PrimaryButton>
                    </>
                  )}
                </CardBody>
              </Card>
            )}

            {/* Inspiration Card */}
            <Card>
              <CardBody style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🙏</div>
                <blockquote
                  style={{
                    fontStyle: "italic",
                    color: "#6B7280",
                    margin: "0 0 1rem 0",
                    lineHeight: 1.6,
                  }}
                >
                  "And let us consider how we may spur one another on toward
                  love and good deeds, not giving up meeting together, as some
                  are in the habit of doing, but encouraging one another."
                </blockquote>
                <cite
                  style={{
                    color: "#6B46C1",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                  }}
                >
                  - Hebrews 10:24-25
                </cite>
              </CardBody>
            </Card>
          </div>
        </div>
      </motion.div>
    </Container>
  );
};

export default EventDetailPage;
