import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content">
          <h1>Department of Computer Science</h1>
          <p className="hero-tagline">Empowering Minds Through Technology</p>
          <div className="hero-buttons">
            <Link to="/admissions" className="btn-pill btn-accent">Apply Now</Link>
            <Link to="/about" className="btn-pill btn-primary">Learn More</Link>
          </div>
        </div>
        <div className="hero-img-container">
          <img src="/images/hero.svg" alt="Hero Illustration" className="hero-img" />
        </div>
      </header>

      <section className="stats-row">
        <div className="stat-box">
          <span className="stat-number">500+</span>
          <span>Students</span>
        </div>
        <div className="stat-box">
          <span className="stat-number">30+</span>
          <span>Faculty</span>
        </div>
        <div className="stat-box">
          <span className="stat-number">20+</span>
          <span>Courses</span>
        </div>
        <div className="stat-box">
          <span className="stat-number">10+</span>
          <span>Research Projects</span>
        </div>
      </section>

      <main className="container">
        
        <div className="section-heading">
          <h2>Quick Links</h2>
        </div>
        <div className="flex-row">
          <div className="card">
            <img src="/images/gallery1.svg" alt="Resources" className="card-img" />
            <h3>Student Resources</h3>
            <p>Access study materials and portal.</p>
            <Link to="/resources" className="btn-pill btn-primary">View Resources</Link>
          </div>
          <div className="card">
            <img src="/images/gallery2.svg" alt="Faculty" className="card-img" />
            <h3>Our Faculty</h3>
            <p>Meet our experienced educators.</p>
            <Link to="/faculty" className="btn-pill btn-primary">View Faculty</Link>
          </div>
          <div className="card">
            <img src="/images/gallery3.svg" alt="Courses" className="card-img" />
            <h3>Academic Programs</h3>
            <p>Explore our CS curriculums.</p>
            <Link to="/courses" className="btn-pill btn-primary">View Courses</Link>
          </div>
        </div>

        <div className="section-heading">
          <h2>Latest Announcements</h2>
        </div>
        <div className="flex-row">
          <div className="card">
            <h3>Mid Exams Schedule</h3>
            <p>Exams starting from April 30th. Check portal for details.</p>
          </div>
          <div className="card">
            <h3>Final Project Submission</h3>
            <p>Deadline is May 10th for final year students.</p>
          </div>
          <div className="card">
            <h3>AI Seminar</h3>
            <p>Join us on May 15th for an insightful AI Seminar.</p>
          </div>
        </div>

        <div className="section-heading">
          <h2>Upcoming Events</h2>
        </div>
        <div className="flex-row">
          <div className="card">
            <img src="/images/event.svg" alt="Hackathon" className="card-img" />
            <h3>Hackathon 2026</h3>
            <p>June 5</p>
          </div>
          <div className="card">
            <img src="/images/event.svg" alt="Web Dev" className="card-img" />
            <h3>Web Dev Workshop</h3>
            <p>June 12</p>
          </div>
          <div className="card">
            <img src="/images/event.svg" alt="Career Fair" className="card-img" />
            <h3>Career Fair</h3>
            <p>June 20</p>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
