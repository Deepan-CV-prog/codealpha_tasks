
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getEventById } from "../services/api";
import Navbar from "../components/Navbar";
import RegistrationForm from "../components/RegistrationForm";
import { CalendarDays, MapPin, Users, ArrowLeft } from "lucide-react";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEvent = async () => {
    try {
      const data = await getEventById(id);
      setEvent(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load event.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvent();
  }, [id]);

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <Link to="/" className="back-link">
          <ArrowLeft size={17} /> Back to Events
        </Link>

        {loading ? (
          <div className="loading-state">Loading event...</div>
        ) : error ? (
          <div className="error-state">{error}</div>
        ) : event ? (
          <div className="event-details-layout">
            <section className="event-details">
              {event.imageUrl && (
                <img
                  className="event-details-image"
                  src={event.imageUrl}
                  alt={event.title}
                />
              )}

              <span className="hero-badge">EVENT DETAILS</span>
              <h1>{event.title}</h1>
              <p>{event.description}</p>

              <div className="event-detail-item">
                <CalendarDays size={19} />
                {new Date(event.date).toLocaleString()}
              </div>

              <div className="event-detail-item">
                <MapPin size={19} />
                {event.venue}
              </div>

              <div className="event-detail-item">
                <Users size={19} />
                {event.availableSeats} seats available
              </div>
            </section>

            <aside>
              {event.availableSeats > 0 && new Date(event.date) > new Date() ? (
                <RegistrationForm
                  eventId={event._id}
                  onSuccess={fetchEvent}
                />
              ) : (
                <div className="empty-state">
                  Registration is currently unavailable.
                </div>
              )}
            </aside>
          </div>
        ) : null}
      </main>
    </div>
  );
}

export default EventDetails;
