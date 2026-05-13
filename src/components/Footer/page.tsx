import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-white px-8 py-12 mt-auto flex justify-around flex-wrap gap-8">
      <div className="flex flex-col gap-4">
        <h4 className="text-accent mb-2 font-playfair text-lg font-bold">Quick Links</h4>
        <Link to="/about" className="text-white/70 transition-colors hover:text-white">About Us</Link>
        <Link to="/admissions" className="text-white/70 transition-colors hover:text-white">Admissions</Link>
        <Link to="/contact" className="text-white/70 transition-colors hover:text-white">Contact</Link>
      </div>
      <div className="flex flex-col gap-4">
        <h4 className="text-accent mb-2 font-playfair text-lg font-bold">Contact Info</h4>
        <p>University of Gujrat</p>
        <p>cs.dept@uog.edu.pk</p>
        <p>+92 53 111 222 333</p>
      </div>
      <div className="flex flex-col gap-4">
        <h4 className="text-accent mb-2 font-playfair text-lg font-bold">Social Media</h4>
        <Link to="#" className="text-white/70 transition-colors hover:text-white">Facebook</Link>
        <Link to="#" className="text-white/70 transition-colors hover:text-white">Twitter</Link>
        <Link to="#" className="text-white/70 transition-colors hover:text-white">LinkedIn</Link>
      </div>
    </footer>
  );
}
