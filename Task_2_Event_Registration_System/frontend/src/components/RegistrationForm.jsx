
import { useState } from "react";
import { registerForEvent } from "../services/api";

function RegistrationForm({ eventId, onSuccess }) {
  const [form, setForm] = useState({
    participantName: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const result = await registerForEvent({
        eventId,
        ...form,
      });

      setSuccess(result.message);
      setForm({
        participantName: "",
        email: "",
        phone: "",
      });

      onSuccess?.();
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <h2>Register for this event</h2>

      <input
        name="participantName"
        placeholder="Your full name"
        value={form.participantName}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email address"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        type="tel"
        name="phone"
        placeholder="Phone number"
        value={form.phone}
        onChange={handleChange}
        required
      />

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Registering..." : "Confirm Registration"}
      </button>
    </form>
  );
}

export default RegistrationForm;
