
import { useState } from "react";
import Navbar from "../components/Navbar";
import {
  getMyRegistrations,
  cancelRegistration,
} from "../services/api";
import { CalendarDays, MapPin, XCircle } from "lucide-react";

function MyRegistrations() {
  const [email, setEmail] = useState("");
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const searchRegistrations = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const data = await getMyRegistrations(email.trim());
      setRegistrations(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to retrieve registrations.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this registration?")) return;

    try {
      await cancelRegistration(id);
      setRegistrations((previous) =>
        previous.map((item) =>
          item._id === id ? { ...item, status: "Cancelled" } : item
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || "Cancellation failed.");
    }
  };

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <section className="page-heading">
          <span className="hero-badge">YOUR EVENTS</span>
          <h1>My Registrations</h1>
          <p>Find and manage your event registrations using your email.</p>
        </section>

        <form className="search-form" onSubmit={searchRegistrations}>
          <input
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Find Registrations"}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {searched && !loading && !error && (
          registrations.length === 0 ? (
            <div className="empty-state">No registrations found.</div>
          ) : (
            <div className="registration-list">
              {registrations.map((item) => (
                <article className="registration-card" key={item._id}>
                  <div>
                    <h3>{item.event?.title || "Event unavailable"}</h3>
                    <p><CalendarDays size={15} /> {item.event?.date ? new Date(item.event.date).toLocaleString() : "—"}</p>
                    <p><MapPin size={15} /> {item.event?.venue || "—"}</p>
                    <span className={`status-badge ${item.status === "Cancelled" ? "cancelled" : ""}`}>
                      {item.status}
                    </span>
                  </div>

                  {item.status === "Registered" && (
                    <button
                      className="delete-button"
                      onClick={() => handleCancel(item._id)}
                    >
                      <XCircle size={17} /> Cancel
                    </button>
                  )}
                </article>
              ))}
            </div>
          )
        )}
      </main>
    </div>
  );
}

export default MyRegistrations;
