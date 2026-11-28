
import { useEffect, useState } from "react";
import { createEvent, updateEvent } from "../services/api";

const initialForm = {
  title: "",
  description: "",
  date: "",
  venue: "",
  capacity: "",
  imageUrl: "",
};

function EventForm({ selectedEvent, onSuccess, onCancel }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedEvent) {
      setForm({
        title: selectedEvent.title,
        description: selectedEvent.description,
        date: new Date(selectedEvent.date).toISOString().slice(0, 16),
        venue: selectedEvent.venue,
        capacity: selectedEvent.capacity,
        imageUrl: selectedEvent.imageUrl || "",
      });
    } else {
      setForm(initialForm);
    }
  }, [selectedEvent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const payload = {
        ...form,
        capacity: Number(form.capacity),
      };

      if (selectedEvent) {
        await updateEvent(selectedEvent._id, payload);
      } else {
        await createEvent(payload);
      }

      setForm(initialForm);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save event.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <h2>{selectedEvent ? "Edit Event" : "Create New Event"}</h2>

      <input
        name="title"
        placeholder="Event title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Event description"
        value={form.description}
        onChange={handleChange}
        required
      />

      <label>Event date and time</label>
      <input
        type="datetime-local"
        name="date"
        value={form.date}
        onChange={handleChange}
        min={new Date(Date.now() + 60000).toISOString().slice(0, 16)}
        required
      />

      <input
        name="venue"
        placeholder="Event venue"
        value={form.venue}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="capacity"
        placeholder="Maximum participants"
        min="1"
        value={form.capacity}
        onChange={handleChange}
        required
      />

      <input
        name="imageUrl"
        placeholder="Event image URL (optional)"
        value={form.imageUrl}
        onChange={handleChange}
      />

      {error && <p className="error-message">{error}</p>}

      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : selectedEvent ? "Update Event" : "Create Event"}
        </button>

        {onCancel && (
          <button type="button" className="cancel-button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default EventForm;
