import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Raju-Anime</Link>
      </div>
      <ul className="nav-links">
  <li><Link to="/">Home</Link></li>
  {/* <li><Link to="/popular">Popular</Link></li> */}
  <li><Link to="/search">Search</Link></li>  {/* ✅ Added Search Link */}
  <li><Link to="/popular">Popular Anime</Link></li>
  <li><Link to="/about">About</Link></li>  {/* ✅ About Page Link */}
  <li><Link to="/contact">Contact Us</Link></li>  {/* ✅ Contact Us Page Link */}
</ul>
    </nav>
  );
}

export default Navbar;