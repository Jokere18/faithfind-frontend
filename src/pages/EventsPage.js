import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
  FaSearch,
  FaFilter,
} from "react-icons/fa";
import { eventsAPI } from "../services/api";
import {
  Container,
  Card,
  CardBody,
  Input,
  PrimaryButton,
  Alert,
} from "../styles/StyledComponents";

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [events, searchTerm, filterType]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await eventsAPI.getEvents();
      setEvents(data);
      setError(null);
    } catch (err) {
      setError("Failed to load events");
      console.error("Error fetching events:", err);
    } finally {
      setLoading(false);
    }
  };

  const filterEvents = () => {
    let filtered = events;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (event) =>
          event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          event.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by type
    if (filterType !== "all") {
      const today = new Date().toISOString().split("T")[0];
      if (filterType === "upcoming") {
        filtered = filtered.filter((event) => event.date >= today);
      } else if (filterType === "past") {
        filtered = filtered.filter((event) => event.date < today);
      }
    }

    // Sort by date
    filtered.sort((a, b) => new Date(a.date) - new Date(b.date));

    setFilteredEvents(filtered);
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
          <p>Loading events...</p>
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
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "3rem",
            padding: "2rem 0",
          }}
        >
          <h1
            style={{
              fontSize: "3rem",
              marginBottom: "1rem",
              background: "linear-gradient(135deg, #6B46C1, #7C3AED)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Church Events ✝️
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "#6B7280",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            "For where two or three gather in my name, there am I with them." -
            Matthew 18:20
          </p>
        </div>

        {/* Search and Filter */}
        <Card style={{ marginBottom: "2rem" }}>
          <CardBody>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <div style={{ position: "relative" }}>
                <Input
                  type="text"
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ paddingLeft: "3rem" }}
                />
                <FaSearch
                  style={{
                    position: "absolute",
                    left: "1rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#6B7280",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "1rem",
                  flexWrap: "wrap",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <FaFilter style={{ color: "#6B7280" }} />
                  <span style={{ color: "#4B5563", fontWeight: "500" }}>
                    Filter:
                  </span>
                </div>

                <div style={{ display: "flex", gap: "0.5rem" }}>
                  {["all", "upcoming", "past"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setFilterType(type)}
                      style={{
                        padding: "0.5rem 1rem",
                        borderRadius: "8px",
                        border:
                          filterType === type
                            ? "2px solid #6B46C1"
                            : "2px solid #E5E7EB",
                        background:
                          filterType === type
                            ? "rgba(107, 70, 193, 0.1)"
                            : "white",
                        color: filterType === type ? "#6B46C1" : "#6B7280",
                        fontWeight: filterType === type ? "600" : "400",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        textTransform: "capitalize",
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {error && (
          <Alert className="error" style={{ marginBottom: "2rem" }}>
            {error}
          </Alert>
        )}

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 0" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📅</div>
            <h3 style={{ marginBottom: "0.5rem" }}>No events found</h3>
            <p style={{ color: "#6B7280" }}>
              {searchTerm || filterType !== "all"
                ? "Try adjusting your search or filter criteria"
                : "No events are currently scheduled"}
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap: "1.5rem",
              marginBottom: "2rem",
            }}
          >
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card
                  style={{
                    height: "100%",
                    background: isUpcoming(event.date)
                      ? "linear-gradient(135deg, rgba(107, 70, 193, 0.05), rgba(124, 58, 237, 0.05))"
                      : "linear-gradient(135deg, rgba(107, 114, 128, 0.05), rgba(75, 85, 99, 0.05))",
                    borderLeft: isUpcoming(event.date)
                      ? "4px solid #6B46C1"
                      : "4px solid #9CA3AF",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                >
                  <Link
                    to={`/events/${event.id}`}
                    style={{
                      textDecoration: "none",
                      color: "inherit",
                      height: "100%",
                    }}
                  >
                    <CardBody
                      style={{
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            marginBottom: "1rem",
                          }}
                        >
                          <h3
                            style={{
                              margin: 0,
                              color: isUpcoming(event.date)
                                ? "#6B46C1"
                                : "#6B7280",
                            }}
                          >
                            {event.name}
                          </h3>
                          {isUpcoming(event.date) && (
                            <span
                              style={{
                                padding: "0.25rem 0.5rem",
                                background: "#10B981",
                                color: "white",
                                borderRadius: "12px",
                                fontSize: "0.75rem",
                                fontWeight: "600",
                              }}
                            >
                              Upcoming
                            </span>
                          )}
                        </div>

                        <p
                          style={{
                            color: "#6B7280",
                            marginBottom: "1.5rem",
                            lineHeight: 1.6,
                          }}
                        >
                          {event.description}
                        </p>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.75rem",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                          }}
                        >
                          <FaCalendarAlt style={{ color: "#6B46C1" }} />
                          <span style={{ fontWeight: "500" }}>
                            {formatDate(event.date)}
                          </span>
                        </div>

                        {event.time && (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                            }}
                          >
                            <FaClock style={{ color: "#6B46C1" }} />
                            <span>{formatTime(event.time)}</span>
                          </div>
                        )}

                        {event.location && (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                            }}
                          >
                            <FaMapMarkerAlt style={{ color: "#6B46C1" }} />
                            <span>{event.location}</span>
                          </div>
                        )}

                        {event.capacity && (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                            }}
                          >
                            <FaUsers style={{ color: "#6B46C1" }} />
                            <span>Capacity: {event.capacity}</span>
                          </div>
                        )}
                      </div>
                    </CardBody>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Call to Action */}
        <div
          style={{
            textAlign: "center",
            padding: "3rem 0",
            borderTop: "1px solid #E5E7EB",
          }}
        >
          <h3 style={{ marginBottom: "1rem" }}>Ready to Join Us? 🙏</h3>
          <p
            style={{
              color: "#6B7280",
              marginBottom: "2rem",
              maxWidth: "500px",
              margin: "0 auto 2rem auto",
            }}
          >
            Experience the joy of fellowship and spiritual growth. All are
            welcome in God's house.
          </p>
          <Link to="/register">
            <PrimaryButton
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join Our Community
            </PrimaryButton>
          </Link>
        </div>
      </motion.div>
    </Container>
  );
};

export default EventsPage;
