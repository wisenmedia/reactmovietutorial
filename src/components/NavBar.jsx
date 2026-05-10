import { Link } from "react-router-dom";
import "../css/Navbar.css";

function NavBar() {
  return (
    <nav className="navbar">
        <div className="navbar-brand">
            <Link to="/">Movie Library</Link>
        </div>
        <div className="navbar-links">
            <Link to="/" className="nav-lins">Home</Link>
            <Link to="/favorites" className="nav-links">Favorites</Link>
      </div>
    </nav>
  );
}
export default NavBar;