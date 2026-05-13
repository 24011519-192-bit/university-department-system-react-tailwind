import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Events() {
  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content flex-center">
          <h1>Upcoming Events</h1>
          <p className="hero-tagline">Join us for exciting activities and learning.</p>
        </div>
      </header>

      <main className="container">
        
        <div className="flex-row">
          <div className="card">
            <img src="/images/event.svg" alt="Hackathon" className="card-img" />
            <h3>Hackathon 2026</h3>
            <p><strong>Date:</strong> June 5</p>
            <p><strong>Venue:</strong> Main Auditorium</p>
          </div>
          <div className="card">
            <img src="/images/event.svg" alt="Web Dev" className="card-img" />
            <h3>Web Dev Workshop</h3>
            <p><strong>Date:</strong> June 12</p>
            <p><strong>Venue:</strong> Lab 3</p>
          </div>
          <div className="card">
            <img src="/images/event.svg" alt="Career Fair" className="card-img" />
            <h3>Career Fair</h3>
            <p><strong>Date:</strong> June 20</p>
            <p><strong>Venue:</strong> University Grounds</p>
          </div>
          <div className="card">
            <img src="/images/event.svg" alt="AI Seminar" className="card-img" />
            <h3>AI Seminar</h3>
            <p><strong>Date:</strong> July 1</p>
            <p><strong>Venue:</strong> Seminar Hall A</p>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
