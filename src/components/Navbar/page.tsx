import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isActive = (path: string) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <img src="/images/logo.svg" alt="Logo" width="40" height="40" />
        <span>UOG CS</span>
      </Link>
      <button className="menu-toggle" onClick={toggleMenu}>
        ☰
      </button>
      <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
        <Link to="/courses" className={`nav-link ${isActive('/courses')}`}>Courses</Link>
        <Link to="/admissions" className={`nav-link ${isActive('/admissions')}`}>Admissions</Link>
        <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>Contact</Link>
        <Link to="/about" className={`nav-link ${isActive('/about')}`}>About</Link>
        <Link to="/login" className={`nav-link ${isActive('/login')}`}>Login</Link>
        <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>Dashboard</Link>
        
        <div className="nav-dropdown">
          <button className="nav-more">More ▾</button>
          <div className="nav-dropdown-menu">
            <Link to="/faculty" className={isActive('/faculty')}>Faculty</Link>
            <Link to="/announcements" className={isActive('/announcements')}>Announcements</Link>
            <Link to="/events" className={isActive('/events')}>Events</Link>
            <Link to="/resources" className={isActive('/resources')}>Resources</Link>
            <Link to="/research" className={isActive('/research')}>Research</Link>
            <Link to="/gallery" className={isActive('/gallery')}>Gallery</Link>
            <Link to="/register" className={isActive('/register')}>Register</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
