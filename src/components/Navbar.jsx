import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <aside className="sidebar">
      <h1>Secure Gallery</h1>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/image/1">Image Details</NavLink>
        <NavLink to="/login">Login</NavLink>
      </nav>
    </aside>
  );
}

export default Navbar;
