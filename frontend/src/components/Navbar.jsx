
import { Link, NavLink } from "react-router-dom";
import { Link2, BarChart3, Home } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <div className="logo-icon">
          <Link2 size={24} />
        </div>
        <span>LinkLite</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>
          <Home size={18} />
          Home
        </NavLink>

        <NavLink to="/analytics">
          <BarChart3 size={18} />
          Analytics
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
