import { useState, useEffect } from 'react';
import { FaSearch, FaBell, FaCaretDown, FaSun, FaMoon } from 'react-icons/fa';
import './Navbar.css';

function Navbar({ darkMode, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-left">
        <h1 className="logo">NETFLUX</h1>
        <ul className="nav-links">
          <li className="active">Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
        </ul>
      </div>
      <div className="navbar-right">
        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
        <FaSearch className="nav-icon" />
        <FaBell className="nav-icon" />
        <div className="profile">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=32&h=32&fit=crop"
            alt="Profile"
          />
          <FaCaretDown />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
