import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-col">
        <h4>Quick Links</h4>
        <Link to="/about" className="footer-link">About Us</Link>
        <Link to="/admissions" className="footer-link">Admissions</Link>
        <Link to="/contact" className="footer-link">Contact</Link>
      </div>
      <div className="footer-col">
        <h4>Contact Info</h4>
        <p>University of Gujrat</p>
        <p>cs.dept@uog.edu.pk</p>
        <p>+92 53 111 222 333</p>
      </div>
      <div className="footer-col">
        <h4>Social Media</h4>
        <Link to="#" className="footer-link">Facebook</Link>
        <Link to="#" className="footer-link">Twitter</Link>
        <Link to="#" className="footer-link">LinkedIn</Link>
      </div>
    </footer>
  );
}
