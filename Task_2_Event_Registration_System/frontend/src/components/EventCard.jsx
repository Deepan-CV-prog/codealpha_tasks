
import { Link } from "react-router-dom";
import { CalendarDays, MapPin, Users, ArrowRight } from "lucide-react";

function EventCard({ event }) {
  const availableSeats = event.availableSeats ?? event.capacity;

  return (
    <article className="event-card">
      <div className="event-card-image">
        {event.imageUrl ? (
          <img src={event.imageUrl} alt={event.title} />
        ) : (
          <div className="event-image-placeholder">
            <CalendarDays size={45} />
          </div>
        )}
        <span className="event-category">UPCOMING EVENT</span>
      </div>

      <div className="event-card-body">
        <h3>{event.title}</h3>
        <p className="event-description">{event.description}</p>

        <div className="event-meta">
          <span>
            <CalendarDays size={16} />
            {new Date(event.date).toLocaleDateString()}
          </span>

          <span>
            <MapPin size={16} />
            {event.venue}
          </span>

          <span>
            <Users size={16} />
            {availableSeats} seats available
          </span>
        </div>

        <Link to={`/events/${event._id}`} className="event-button">
          View Details <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  );
}

export default EventCard;
