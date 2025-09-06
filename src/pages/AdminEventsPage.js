import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaSearch,
  FaFilter,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
  FaUserShield,
} from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";
import { adminAPI } from "../services/api";
import {
  Container,
  Card,
  CardHeader,
  CardBody,
  Input,
  PrimaryButton,
  Alert,
} from "../styles/StyledComponents";

const AdminEventsPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [deleteLoading, setDeleteLoading] = useState(null);

  useEffect(() => {
    if (isAuthenticated && user?.is_admin) {
      fetchEvents();
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    filterEvents();
  }, [events, searchTerm, filterType]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const events = await adminAPI.getEvents();
      setEvents(events || []);
      setError(null);
    } catch (err) {
      setError("Failed to load events");
      console.error("Error fetching admin events:", err);
    } finally {
      setLoading(false);
    }
  };

  const filterEvents = () => {
    let filtered = [...events];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (event) =>
          event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (event.location &&
            event.location.toLowerCase().includes(searchTerm.toLowerCase()))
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

    // Sort by date (newest first for admin view)
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    setFilteredEvents(filtered);
  };

  const handleDeleteEvent = async (eventId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this event? This action cannot be undone."
      )
    ) {
      return;
    }

    try {
      setDeleteLoading(eventId);
      await adminAPI.deleteEvent(eventId);
      // Remove the event from the local state
      setEvents((prevEvents) =>
        prevEvents.filter((event) => event.id !== eventId)
      );
      setError(null);
    } catch (err) {
      setError("Failed to delete event");
      console.error("Delete event error:", err);
    } finally {
      setDeleteLoading(null);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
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

  const isUpcoming = (dateString) => {
    const eventDate = new Date(dateString);
    const today = new Date();
    return eventDate >= today;
  };

  // Check if user is admin
  if (!isAuthenticated || !user?.is_admin) {
    return (
      <Container>
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔒</div>
          <h3>Admin Access Required</h3>
          <p style={{ color: "#6B7280", marginBottom: "2rem" }}>
            You need administrator privileges to manage events.
          </p>
          <Link to="/events">
            <PrimaryButton>View Public Events</PrimaryButton>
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
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "2.5rem",
                marginBottom: "0.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "linear-gradient(135deg, #DC2626, #EF4444)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              <FaUserShield />
              Admin Events
            </h1>
            <p style={{ color: "#6B7280", margin: 0 }}>
              Manage church events and community gatherings
            </p>
          </div>
          <Link to="/admin/events/create">
            <PrimaryButton
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaPlus style={{ marginRight: "0.5rem" }} />
              Create New Event
            </PrimaryButton>
          </Link>
        </div>

        {error && (
          <Alert className="error" style={{ marginBottom: "2rem" }}>
            {error}
          </Alert>
        )}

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
                  placeholder="Search events by name, description, or location..."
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

                <div
                  style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}
                >
                  {[
                    { value: "all", label: "All Events" },
                    { value: "upcoming", label: "Upcoming" },
                    { value: "past", label: "Past Events" },
                  ].map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setFilterType(type.value)}
                      style={{
                        padding: "0.5rem 1rem",
                        borderRadius: "8px",
                        border:
                          filterType === type.value
                            ? "2px solid #DC2626"
                            : "2px solid #E5E7EB",
                        background:
                          filterType === type.value
                            ? "rgba(220, 38, 38, 0.1)"
                            : "white",
                        color:
                          filterType === type.value ? "#DC2626" : "#6B7280",
                        fontWeight: filterType === type.value ? "600" : "400",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        fontSize: "0.9rem",
                      }}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>

                <div
                  style={{
                    marginLeft: "auto",
                    color: "#6B7280",
                    fontSize: "0.9rem",
                    fontWeight: "500",
                  }}
                >
                  {filteredEvents.length} event
                  {filteredEvents.length !== 1 ? "s" : ""}
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Events List */}
        {filteredEvents.length === 0 ? (
          <Card>
            <CardBody>
              <div style={{ textAlign: "center", padding: "3rem 0" }}>
                <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>
                  {searchTerm || filterType !== "all" ? "🔍" : "📅"}
                </div>
                <h3 style={{ marginBottom: "0.5rem" }}>
                  {searchTerm || filterType !== "all"
                    ? "No events found"
                    : "No events created yet"}
                </h3>
                <p style={{ color: "#6B7280", marginBottom: "2rem" }}>
                  {searchTerm || filterType !== "all"
                    ? "Try adjusting your search or filter criteria"
                    : "Create your first event to get started"}
                </p>
                {!searchTerm && filterType === "all" && (
                  <Link to="/admin/events/create">
                    <PrimaryButton>Create First Event</PrimaryButton>
                  </Link>
                )}
              </div>
            </CardBody>
          </Card>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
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
                    background: isUpcoming(event.date)
                      ? "linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(5, 150, 105, 0.05))"
                      : "linear-gradient(135deg, rgba(107, 114, 128, 0.05), rgba(75, 85, 99, 0.05))",
                    borderLeft: isUpcoming(event.date)
                      ? "4px solid #10B981"
                      : "4px solid #9CA3AF",
                  }}
                >
                  <CardBody>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr auto",
                        gap: "2rem",
                        alignItems: "start",
                      }}
                    >
                      {/* Event Info */}
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            marginBottom: "1rem",
                            flexWrap: "wrap",
                          }}
                        >
                          <h3
                            style={{
                              margin: 0,
                              color: isUpcoming(event.date)
                                ? "#064E3B"
                                : "#6B7280",
                              fontSize: "1.4rem",
                            }}
                          >
                            {event.name}
                          </h3>
                          <span
                            style={{
                              padding: "0.25rem 0.75rem",
                              background: isUpcoming(event.date)
                                ? "#10B981"
                                : "#9CA3AF",
                              color: "white",
                              borderRadius: "12px",
                              fontSize: "0.75rem",
                              fontWeight: "600",
                            }}
                          >
                            {isUpcoming(event.date) ? "Upcoming" : "Past"}
                          </span>
                        </div>

                        <p
                          style={{
                            color: "#6B7280",
                            marginBottom: "1.5rem",
                            lineHeight: 1.6,
                            fontSize: "1rem",
                          }}
                        >
                          {event.description}
                        </p>

                        {/* Event Details Grid */}
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns:
                              "repeat(auto-fit, minmax(200px, 1fr))",
                            gap: "1rem",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                            }}
                          >
                            <FaCalendarAlt
                              style={{
                                color: isUpcoming(event.date)
                                  ? "#10B981"
                                  : "#9CA3AF",
                              }}
                            />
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
                              <FaClock
                                style={{
                                  color: isUpcoming(event.date)
                                    ? "#10B981"
                                    : "#9CA3AF",
                                }}
                              />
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
                              <FaMapMarkerAlt
                                style={{
                                  color: isUpcoming(event.date)
                                    ? "#10B981"
                                    : "#9CA3AF",
                                }}
                              />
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
                              <FaUsers
                                style={{
                                  color: isUpcoming(event.date)
                                    ? "#10B981"
                                    : "#9CA3AF",
                                }}
                              />
                              <span>Capacity: {event.capacity}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.5rem",
                          minWidth: "120px",
                        }}
                      >
                        <Link to={`/events/${event.id}`}>
                          <button
                            style={{
                              width: "100%",
                              padding: "0.75rem 1rem",
                              background: "#6B46C1",
                              color: "white",
                              border: "none",
                              borderRadius: "8px",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "0.5rem",
                              fontSize: "0.9rem",
                              fontWeight: "500",
                              transition: "background 0.2s",
                            }}
                          >
                            <FaEye />
                            View
                          </button>
                        </Link>

                        <Link to={`/admin/events/${event.id}/edit`}>
                          <button
                            style={{
                              width: "100%",
                              padding: "0.75rem 1rem",
                              background: "#F59E0B",
                              color: "white",
                              border: "none",
                              borderRadius: "8px",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "0.5rem",
                              fontSize: "0.9rem",
                              fontWeight: "500",
                              transition: "background 0.2s",
                            }}
                          >
                            <FaEdit />
                            Edit
                          </button>
                        </Link>

                        <button
                          onClick={() => handleDeleteEvent(event.id)}
                          disabled={deleteLoading === event.id}
                          style={{
                            width: "100%",
                            padding: "0.75rem 1rem",
                            background:
                              deleteLoading === event.id
                                ? "#9CA3AF"
                                : "#EF4444",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            cursor:
                              deleteLoading === event.id
                                ? "not-allowed"
                                : "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "0.5rem",
                            fontSize: "0.9rem",
                            fontWeight: "500",
                            transition: "background 0.2s",
                          }}
                        >
                          <FaTrash />
                          {deleteLoading === event.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Footer Actions */}
        <div
          style={{
            textAlign: "center",
            padding: "3rem 0 2rem 0",
            borderTop: "1px solid #E5E7EB",
            marginTop: "3rem",
          }}
        >
          <h3 style={{ marginBottom: "1rem" }}>
            Ready to Create Something New? ✨
          </h3>
          <p
            style={{
              color: "#6B7280",
              marginBottom: "2rem",
              maxWidth: "500px",
              margin: "0 auto 2rem auto",
            }}
          >
            Plan meaningful events that bring your community together in
            fellowship and worship.
          </p>
          <Link to="/admin/events/create">
            <PrimaryButton
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaPlus style={{ marginRight: "0.5rem" }} />
              Create New Event
            </PrimaryButton>
          </Link>
        </div>
      </motion.div>
    </Container>
  );
};

export default AdminEventsPage;
