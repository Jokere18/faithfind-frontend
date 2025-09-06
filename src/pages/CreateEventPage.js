import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaCalendarPlus,
  FaEdit,
  FaArrowLeft,
  FaSave,
  FaTimes,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
  FaAlignLeft,
  FaUserShield,
} from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";
import { adminAPI } from "../services/api";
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
} from "../styles/StyledComponents";

const CreateEventPage = () => {
  const { id } = useParams(); // For editing existing events
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    date: "",
    time: "",
    location: "",
    capacity: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [fetchLoading, setFetchLoading] = useState(false);

  useEffect(() => {
    if (isEditing && isAuthenticated && user?.is_admin) {
      fetchEventData();
    }
  }, [id, isAuthenticated, user]);

  const fetchEventData = async () => {
    try {
      setFetchLoading(true);
      const event = await adminAPI.getEvent(id);

      setFormData({
        name: event.name || "",
        description: event.description || "",
        date: event.date || "",
        time: event.time || "",
        location: event.location || "",
        capacity: event.capacity || "",
      });

      setError(null);
    } catch (err) {
      setError("Failed to load event data");
      console.error("Error fetching event:", err);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Event name is required");
      return;
    }

    if (!formData.date) {
      setError("Event date is required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const eventData = {
        ...formData,
        capacity: formData.capacity ? parseInt(formData.capacity, 10) : null,
      };

      if (isEditing) {
        await adminAPI.updateEvent(id, eventData);
        setSuccess("Event updated successfully!");
      } else {
        await adminAPI.createEvent(eventData);
        setSuccess("Event created successfully!");
      }

      // Redirect after a short delay
      setTimeout(() => {
        navigate("/admin/events");
      }, 1500);
    } catch (err) {
      setError(isEditing ? "Failed to update event" : "Failed to create event");
      console.error("Submit error:", err);
    } finally {
      setLoading(false);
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
            You need administrator privileges to create or edit events.
          </p>
          <Link to="/events">
            <PrimaryButton>View Public Events</PrimaryButton>
          </Link>
        </div>
      </Container>
    );
  }

  if (fetchLoading) {
    return (
      <Container>
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🔄</div>
          <p>Loading event data...</p>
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
        {/* Back Button */}
        <div style={{ marginBottom: "2rem" }}>
          <Link
            to="/admin/events"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "#DC2626",
              textDecoration: "none",
              fontWeight: "500",
              transition: "color 0.2s",
            }}
          >
            <FaArrowLeft />
            Back to Admin Events
          </Link>
        </div>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1
            style={{
              fontSize: "2.5rem",
              marginBottom: "0.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              background: "linear-gradient(135deg, #DC2626, #EF4444)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {isEditing ? <FaEdit /> : <FaCalendarPlus />}
            {isEditing ? "Edit Event" : "Create New Event"}
          </h1>
          <p style={{ color: "#6B7280", margin: 0 }}>
            {isEditing
              ? "Update event details and save your changes"
              : "Plan a meaningful gathering for your community"}
          </p>
        </div>

        {/* Form Card */}
        <Card style={{ maxWidth: "800px", margin: "0 auto" }}>
          <CardHeader>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}
            >
              <FaUserShield style={{ color: "#DC2626" }} />
              <h3 style={{ margin: 0 }}>Event Details</h3>
            </div>
          </CardHeader>
          <CardBody>
            {error && (
              <Alert className="error" style={{ marginBottom: "2rem" }}>
                {error}
              </Alert>
            )}

            {success && (
              <Alert
                className="success"
                style={{
                  marginBottom: "2rem",
                  background:
                    "linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))",
                  color: "#064E3B",
                  borderColor: "#10B981",
                }}
              >
                {success}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              {/* Event Name */}
              <FormGroup>
                <Label htmlFor="name">Event Name *</Label>
                <div style={{ position: "relative" }}>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter event name (e.g., Sunday Morning Service)"
                    style={{ paddingLeft: "3rem" }}
                  />
                  <FaCalendarAlt
                    style={{
                      position: "absolute",
                      left: "1rem",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#6B7280",
                    }}
                  />
                </div>
              </FormGroup>

              {/* Description */}
              <FormGroup>
                <Label htmlFor="description">Description</Label>
                <div style={{ position: "relative" }}>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your event, what attendees can expect, and any special details..."
                    rows={4}
                    style={{
                      width: "100%",
                      padding: "0.75rem 1rem 0.75rem 3rem",
                      border: "2px solid #E5E7EB",
                      borderRadius: "12px",
                      fontSize: "1rem",
                      fontFamily: "inherit",
                      resize: "vertical",
                      minHeight: "120px",
                      lineHeight: 1.6,
                    }}
                  />
                  <FaAlignLeft
                    style={{
                      position: "absolute",
                      left: "1rem",
                      top: "1rem",
                      color: "#6B7280",
                    }}
                  />
                </div>
              </FormGroup>

              {/* Date and Time Row */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                  "@media (max-width: 768px)": {
                    gridTemplateColumns: "1fr",
                  },
                }}
              >
                <FormGroup>
                  <Label htmlFor="date">Date *</Label>
                  <div style={{ position: "relative" }}>
                    <Input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      style={{ paddingLeft: "3rem" }}
                      min={new Date().toISOString().split("T")[0]} // Prevent past dates
                    />
                    <FaCalendarAlt
                      style={{
                        position: "absolute",
                        left: "1rem",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#6B7280",
                      }}
                    />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="time">Time</Label>
                  <div style={{ position: "relative" }}>
                    <Input
                      type="time"
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      style={{ paddingLeft: "3rem" }}
                    />
                    <FaClock
                      style={{
                        position: "absolute",
                        left: "1rem",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#6B7280",
                      }}
                    />
                  </div>
                </FormGroup>
              </div>

              {/* Location and Capacity Row */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr",
                  gap: "1rem",
                  "@media (max-width: 768px)": {
                    gridTemplateColumns: "1fr",
                  },
                }}
              >
                <FormGroup>
                  <Label htmlFor="location">Location</Label>
                  <div style={{ position: "relative" }}>
                    <Input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Enter venue or address (e.g., Main Sanctuary, Fellowship Hall)"
                      style={{ paddingLeft: "3rem" }}
                    />
                    <FaMapMarkerAlt
                      style={{
                        position: "absolute",
                        left: "1rem",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#6B7280",
                      }}
                    />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="capacity">Capacity</Label>
                  <div style={{ position: "relative" }}>
                    <Input
                      type="number"
                      id="capacity"
                      name="capacity"
                      value={formData.capacity}
                      onChange={handleChange}
                      placeholder="Max attendees"
                      min="1"
                      style={{ paddingLeft: "3rem" }}
                    />
                    <FaUsers
                      style={{
                        position: "absolute",
                        left: "1rem",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#6B7280",
                      }}
                    />
                  </div>
                </FormGroup>
              </div>

              {/* Form Buttons */}
              <div
                style={{
                  display: "flex",
                  gap: "1rem",
                  justifyContent: "flex-end",
                  marginTop: "2rem",
                  paddingTop: "2rem",
                  borderTop: "1px solid #E5E7EB",
                }}
              >
                <Link to="/admin/events">
                  <button
                    type="button"
                    style={{
                      padding: "0.75rem 1.5rem",
                      background: "#6B7280",
                      color: "white",
                      border: "none",
                      borderRadius: "12px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontWeight: "500",
                      transition: "background 0.2s",
                    }}
                  >
                    <FaTimes />
                    Cancel
                  </button>
                </Link>

                <PrimaryButton
                  type="submit"
                  disabled={loading}
                  style={{
                    padding: "0.75rem 1.5rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                >
                  <FaSave />
                  {loading
                    ? isEditing
                      ? "Updating..."
                      : "Creating..."
                    : isEditing
                    ? "Update Event"
                    : "Create Event"}
                </PrimaryButton>
              </div>
            </form>

            {/* Help Text */}
            <div
              style={{
                marginTop: "2rem",
                padding: "1.5rem",
                background:
                  "linear-gradient(135deg, rgba(107, 70, 193, 0.1), rgba(124, 58, 237, 0.1))",
                borderRadius: "12px",
                borderLeft: "4px solid #6B46C1",
              }}
            >
              <h5 style={{ margin: "0 0 0.75rem 0", color: "#4C1D95" }}>
                📋 Event Planning Tips
              </h5>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: "1.25rem",
                  color: "#6B46C1",
                  fontSize: "0.9rem",
                  lineHeight: 1.6,
                }}
              >
                <li>
                  Choose a descriptive name that clearly indicates the event
                  type
                </li>
                <li>
                  Include key information in the description: dress code, what
                  to bring, parking details
                </li>
                <li>
                  Set capacity if registration is required or space is limited
                </li>
                <li>
                  Double-check date and time to avoid scheduling conflicts
                </li>
                <li>
                  Include specific location details to help attendees find the
                  venue
                </li>
              </ul>
            </div>
          </CardBody>
        </Card>
      </motion.div>
    </Container>
  );
};

export default CreateEventPage;
