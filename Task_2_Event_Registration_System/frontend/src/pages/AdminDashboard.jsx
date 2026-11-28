
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import EventForm from "../components/EventForm";
import {
  getEvents,
  deleteEvent,
  getAllRegistrations,
} from "../services/api";

function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setError("");
      const [eventData, registrationData] = await Promise.all([
        getEvents(),
        getAllRegistrations(),
      ]);

      setEvents(eventData);
      setRegistrations(registrationData);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load admin data.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event and its registrations?")) return;

    try {
      await deleteEvent(id);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete event.");
    }
  };

  const handleSuccess = () => {
    setShowForm(false);
    setSelectedEvent(null);
    fetchData();
  };

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <section className="page-heading">
          <span className="hero-badge">MANAGEMENT PANEL</span>
          <h1>Admin Dashboard</h1>
          <p>Create events and monitor participant registrations.</p>
        </section>

        {error && <p className="error-message">{error}</p>}

        <section className="admin-stats">
          <div className="analytics-card">
            <div>
              <p>Total Events</p>
              <h3>{events.length}</h3>
            </div>
          </div>

          <div className="analytics-card">
            <div>
              <p>Total Registrations</p>
              <h3>{registrations.filter((r) => r.status === "Registered").length}</h3>
            </div>
          </div>
        </section>

        <div className="section-title-row">
          <div>
            <h2>Manage Events</h2>
            <p>Create, edit and remove events.</p>
          </div>

          <button onClick={() => {
            setSelectedEvent(null);
            setShowForm(!showForm);
          }}>
            {showForm ? "Close Form" : "+ Create Event"}
          </button>
        </div>

        {showForm && (
          <EventForm
            selectedEvent={selectedEvent}
            onSuccess={handleSuccess}
            onCancel={() => {
              setShowForm(false);
              setSelectedEvent(null);
            }}
          />
        )}

        <div className="admin-event-list">
          {events.map((event) => (
            <article className="admin-event-card" key={event._id}>
              <div>
                <h3>{event.title}</h3>
                <p>{event.venue} · {new Date(event.date).toLocaleDateString()}</p>
                <p>{event.registeredCount || 0} / {event.capacity} participants</p>
              </div>

              <div className="admin-actions">
                <button onClick={() => {
                  setSelectedEvent(event);
                  setShowForm(true);
                }}>
                  Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() => handleDelete(event._id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>

        <section className="performance-section">
          <h2>Participant Registrations</h2>

          <div className="performance-table-wrapper">
            <table className="performance-table">
              <thead>
                <tr>
                  <th>Participant</th>
                  <th>Email</th>
                  <th>Event</th>
                  <th>Phone</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {registrations.map((item) => (
                  <tr key={item._id}>
                    <td>{item.participantName}</td>
                    <td>{item.email}</td>
                    <td>{item.event?.title || "—"}</td>
                    <td>{item.phone}</td>
                    <td>{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
