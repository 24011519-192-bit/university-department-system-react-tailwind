import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Resources() {
  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content flex-center">
          <h1>Student Resources</h1>
          <p className="hero-tagline">Essential tools and materials for your studies.</p>
        </div>
      </header>

      <main className="container">
        <div className="flex-row">
          <div className="card">
            <h3>Past Papers</h3>
            <p>Access previous examination papers for preparation.</p>
            <button className="btn-pill btn-primary">Download</button>
          </div>
          <div className="card">
            <h3>Study Material</h3>
            <p>Lecture slides, notes, and course outlines.</p>
            <button className="btn-pill btn-primary">Access Files</button>
          </div>
          <div className="card">
            <h3>Digital Library</h3>
            <p>Connect to the HEC digital library for research papers and books.</p>
            <button className="btn-pill btn-primary">Open Library</button>
          </div>
          <div className="card">
            <h3>Student Portal</h3>
            <p>Check your attendance, grades, and fee status.</p>
            <button className="btn-pill btn-primary">Login to Portal</button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
