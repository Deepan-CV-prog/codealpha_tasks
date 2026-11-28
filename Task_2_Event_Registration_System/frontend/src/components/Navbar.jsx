
import { Link, NavLink } from "react-router-dom";
import { CalendarDays, Home, ClipboardList, LayoutDashboard } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <div className="logo-icon">
          <CalendarDays size={23} />
        </div>
        <span>EventEase</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>
          <Home size={17} /> Events
        </NavLink>

        <NavLink to="/my-registrations">
          <ClipboardList size={17} /> My Registrations
        </NavLink>

        <NavLink to="/admin">
          <LayoutDashboard size={17} /> Admin
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
