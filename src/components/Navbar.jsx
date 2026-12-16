import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <span className="brand">IIUC Bus Finder</span>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/items">Buses</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
