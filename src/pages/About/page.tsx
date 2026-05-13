import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function About() {
  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content flex-center">
          <h1>About the Department</h1>
          <p className="hero-tagline">Learn about our history and achievements.</p>
        </div>
      </header>

      <main className="container">
        
        <div className="flex-row">
          <div className="card">
            <h3 className="section-heading">Our Mission</h3>
            <p>To produce highly skilled computer science professionals who are equipped with the knowledge and capabilities to solve complex real-world problems.</p>
          </div>
          <div className="card">
            <h3 className="section-heading">Our Vision</h3>
            <p>To be recognized globally as a premier center of excellence in computer science education, research, and innovation.</p>
          </div>
        </div>

        <div className="section-heading">
          <h2>Department History</h2>
        </div>
        <div className="card">
          <p>The Department of Computer Science at the University of Gujrat was established to cater to the growing need for IT professionals. Over the years, we have grown significantly, producing top-tier graduates who are leading the tech industry both locally and internationally.</p>
        </div>

        <div className="section-heading">
          <h2>Key Achievements</h2>
        </div>
        <div className="flex-row">
          <div className="card">
            <h3>Top Graduates</h3>
            <p>Consistently producing gold medalists at national tech competitions.</p>
          </div>
          <div className="card">
            <h3>Research Impact</h3>
            <p>Over 100+ publications in recognized international journals.</p>
          </div>
          <div className="card">
            <h3>Industry Collaboration</h3>
            <p>Strong ties with software houses for student internships.</p>
          </div>
          <div className="card">
            <h3>Events & Workshops</h3>
            <p>Hosting annual tech fests and multiple skill development workshops.</p>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
