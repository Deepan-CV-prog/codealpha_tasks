
import { useEffect, useState } from "react";
import { getEvents } from "../services/api";
import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEvents = async () => {
    try {
      setError("");
      const data = await getEvents();
      setEvents(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <section className="hero-section">
          <span className="hero-badge">DISCOVER. CONNECT. EXPERIENCE.</span>
          <h1>Find your next <span>experience.</span></h1>
          <p>Discover exciting events, connect with people and make memories.</p>
        </section>

        <section className="events-section">
          <div className="section-title-row">
            <div>
              <h2>Explore Events</h2>
              <p>Find events that match your interests.</p>
            </div>
            <span className="url-count">{events.length} Events</span>
          </div>

          {loading ? (
            <div className="loading-state">Loading events...</div>
          ) : error ? (
            <div className="error-state">{error}</div>
          ) : events.length === 0 ? (
            <div className="empty-state">
              <h3>No events available yet</h3>
              <p>Check back soon for upcoming events!</p>
            </div>
          ) : (
            <div className="events-grid">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} EventEase. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;
