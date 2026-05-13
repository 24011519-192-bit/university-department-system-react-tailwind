import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Research() {
  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content flex-center">
          <h1>Research & Innovation</h1>
          <p className="hero-tagline">Pioneering solutions for tomorrow.</p>
        </div>
      </header>

      <main className="container">
        
        <div className="section-heading">
          <h2>Ongoing Projects</h2>
        </div>
        <div className="flex-row">
          <div className="card">
            <h3>AI Health System</h3>
            <p>Developing an intelligent diagnostic system for rural clinics.</p>
          </div>
          <div className="card">
            <h3>Smart City</h3>
            <p>IoT solutions for optimal traffic and waste management.</p>
          </div>
          <div className="card">
            <h3>Cyber Security Framework</h3>
            <p>Robust defense mechanisms against zero-day exploits.</p>
          </div>
          <div className="card">
            <h3>Cloud Computing Optimization</h3>
            <p>Resource allocation algorithms to reduce latency and cost.</p>
          </div>
        </div>

        <div className="section-heading">
          <h2>Recent Publications</h2>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Title</th>
              <th>Authors</th>
              <th>Journal</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2025</td>
              <td>Machine Learning in Healthcare</td>
              <td>Dr. Ahmed Khan, Dr. Sara Ali</td>
              <td>IEEE Access</td>
            </tr>
            <tr>
              <td>2025</td>
              <td>Optimized Cloud Storage</td>
              <td>Dr. Bilal Ahmed</td>
              <td>Journal of Cloud Computing</td>
            </tr>
            <tr>
              <td>2024</td>
              <td>IoT Framework for Smart Cities</td>
              <td>Ms. Hina Malik</td>
              <td>IoT Journal</td>
            </tr>
            <tr>
              <td>2024</td>
              <td>Advances in Cyber Security</td>
              <td>Mr. Usman Raza</td>
              <td>Security & Privacy</td>
            </tr>
          </tbody>
        </table>

      </main>

      <Footer />
    </div>
  );
}
