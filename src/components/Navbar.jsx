import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-gray-900 text-white px-5 py-4 flex justify-between items-center relative">
      <div className="text-2xl font-bold">
        <Link to="/">Raju-Anime</Link>
      </div>

      {/* Desktop Navigation */}
      <ul className="hidden md:flex space-x-6 text-lg">

        <li><Link to="/">Home</Link></li>
        <li><Link to="/search">Search</Link></li>
        <li><Link to="/hindi-anime">HindiAnime</Link></li>
        <li><Link to="/popular">Popular Anime</Link></li>
        <li><Link to="/manga">Manga</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
      </ul>

      {/* Mobile Menu Button */}
      <button className="md:hidden text-2xl bg-red-500 p-2 rounded focus:outline-none" onClick={toggleMenu}>
        ☰
      </button>

      {/* Mobile Menu with Smooth Animation */}
      <ul
        className={`absolute top-full left-0 w-full bg-gray-800 text-center py-3 shadow-lg z-50 transition-all duration-500 ease-in-out transform ${
          isMenuOpen ? "translate-y-0 opacity-100 scale-100" : "-translate-y-10 opacity-0 scale-95 hidden"
        }`}
      >
        <li><Link to="/" className="block py-3 hover:text-red-400">Home</Link></li>
        <li><Link to="/search" className="block py-3 hover:text-red-400">Search</Link></li>
        <li><Link to="/popular" className="block py-3 hover:text-red-400">Popular Anime</Link></li>
        <li><Link to="/manga" className="block py-3 hover:text-red-400">Manga</Link></li>
        <li><Link to="/about" className="block py-3 hover:text-red-400">About</Link></li>
        <li><Link to="/contact" className="block py-3 hover:text-red-400">Contact Us</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;