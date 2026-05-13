import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isActive = (path: string) => location.pathname === path ? '!text-accent md:!text-primary md:!bg-light md:!pl-[26px]' : '';
  const isMainActive = (path: string) => location.pathname === path ? '!text-accent' : '';

  return (
    <nav className="bg-primary text-white flex justify-between items-center px-8 py-4 sticky top-0 z-[1000] shadow-md">
      <Link to="/" className="flex items-center gap-2.5 font-playfair text-2xl font-bold">
        <img src="/images/logo.svg" alt="Logo" width="40" height="40" />
        <span>UOG CS</span>
      </Link>
      <button className="block md:hidden bg-transparent border-none text-white text-2xl cursor-pointer" onClick={toggleMenu}>
        ☰
      </button>
      <div className={`flex-col absolute top-full left-0 w-full bg-primary p-4 md:static md:flex md:flex-row md:w-auto md:bg-transparent md:p-0 gap-4 flex-wrap ${isMenuOpen ? 'flex' : 'hidden'}`}>
        <Link to="/" className={`text-white/80 font-medium transition-colors text-sm hover:text-accent ${isMainActive('/')}`}>Home</Link>
        <Link to="/courses" className={`text-white/80 font-medium transition-colors text-sm hover:text-accent ${isMainActive('/courses')}`}>Courses</Link>
        <Link to="/admissions" className={`text-white/80 font-medium transition-colors text-sm hover:text-accent ${isMainActive('/admissions')}`}>Admissions</Link>
        <Link to="/contact" className={`text-white/80 font-medium transition-colors text-sm hover:text-accent ${isMainActive('/contact')}`}>Contact</Link>
        <Link to="/about" className={`text-white/80 font-medium transition-colors text-sm hover:text-accent ${isMainActive('/about')}`}>About</Link>
        <Link to="/login" className={`text-white/80 font-medium transition-colors text-sm hover:text-accent ${isMainActive('/login')}`}>Login</Link>
        <Link to="/dashboard" className={`text-white/80 font-medium transition-colors text-sm hover:text-accent ${isMainActive('/dashboard')}`}>Dashboard</Link>
        
        <div className="relative group">
          <button className="hidden md:block bg-transparent border-none text-white/80 text-sm font-medium cursor-pointer p-0 transition-colors hover:text-accent">More ▾</button>
          <div className="flex md:hidden md:group-hover:flex flex-col md:absolute top-full right-0 bg-transparent md:bg-card border-none md:border md:border-light rounded-none md:rounded-lg shadow-none md:shadow-lg min-w-[180px] z-[999] py-0 md:py-2">
            <Link to="/faculty" className={`block px-0 md:px-5 py-2 md:py-2.5 text-white/80 md:text-gray-800 text-sm transition-all whitespace-nowrap hover:text-accent md:hover:text-primary hover:bg-transparent md:hover:bg-light md:hover:pl-[26px] ${isActive('/faculty')}`}>Faculty</Link>
            <Link to="/announcements" className={`block px-0 md:px-5 py-2 md:py-2.5 text-white/80 md:text-gray-800 text-sm transition-all whitespace-nowrap hover:text-accent md:hover:text-primary hover:bg-transparent md:hover:bg-light md:hover:pl-[26px] ${isActive('/announcements')}`}>Announcements</Link>
            <Link to="/events" className={`block px-0 md:px-5 py-2 md:py-2.5 text-white/80 md:text-gray-800 text-sm transition-all whitespace-nowrap hover:text-accent md:hover:text-primary hover:bg-transparent md:hover:bg-light md:hover:pl-[26px] ${isActive('/events')}`}>Events</Link>
            <Link to="/resources" className={`block px-0 md:px-5 py-2 md:py-2.5 text-white/80 md:text-gray-800 text-sm transition-all whitespace-nowrap hover:text-accent md:hover:text-primary hover:bg-transparent md:hover:bg-light md:hover:pl-[26px] ${isActive('/resources')}`}>Resources</Link>
            <Link to="/research" className={`block px-0 md:px-5 py-2 md:py-2.5 text-white/80 md:text-gray-800 text-sm transition-all whitespace-nowrap hover:text-accent md:hover:text-primary hover:bg-transparent md:hover:bg-light md:hover:pl-[26px] ${isActive('/research')}`}>Research</Link>
            <Link to="/gallery" className={`block px-0 md:px-5 py-2 md:py-2.5 text-white/80 md:text-gray-800 text-sm transition-all whitespace-nowrap hover:text-accent md:hover:text-primary hover:bg-transparent md:hover:bg-light md:hover:pl-[26px] ${isActive('/gallery')}`}>Gallery</Link>
            <Link to="/register" className={`block px-0 md:px-5 py-2 md:py-2.5 text-white/80 md:text-gray-800 text-sm transition-all whitespace-nowrap hover:text-accent md:hover:text-primary hover:bg-transparent md:hover:bg-light md:hover:pl-[26px] ${isActive('/register')}`}>Register</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
