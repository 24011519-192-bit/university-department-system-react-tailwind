import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Gallery() {
  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content flex-center">
          <h1>Photo Gallery</h1>
          <p className="hero-tagline">Glimpses of life at the CS Department.</p>
        </div>
      </header>

      <main className="container">
        
        <div className="flex-row">
          <div className="card">
            <img src="/images/gallery1.svg" alt="Hackathon" className="card-img" />
            <h3>Hackathon</h3>
          </div>
          <div className="card">
            <img src="/images/gallery2.svg" alt="Workshop" className="card-img" />
            <h3>Workshop</h3>
          </div>
          <div className="card">
            <img src="/images/gallery3.svg" alt="Seminar" className="card-img" />
            <h3>Seminar</h3>
          </div>
          <div className="card">
            <img src="/images/gallery4.svg" alt="Student Projects" className="card-img" />
            <h3>Student Projects</h3>
          </div>
          <div className="card">
            <img src="/images/gallery5.svg" alt="Career Fair" className="card-img" />
            <h3>Career Fair</h3>
          </div>
          <div className="card">
            <img src="/images/gallery6.svg" alt="Lab Work" className="card-img" />
            <h3>Lab Work</h3>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
