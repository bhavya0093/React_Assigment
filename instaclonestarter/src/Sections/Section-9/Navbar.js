import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) => ({
    marginRight: "20px",
    textDecoration: "none",
    color: isActive ? "red" : "black",
    fontWeight: isActive ? "bold" : "normal",
  });

  return (
    <nav>
      <NavLink to="/" style={linkStyle}>
        Home
      </NavLink>

      <NavLink to="/deals" style={linkStyle}>
        Deals
      </NavLink>

      <NavLink to="/cart" style={linkStyle}>
        Cart
      </NavLink>
    </nav>
  );
}

export default Navbar;