import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Faculty() {
  const [searchTerm, setSearchTerm] = useState('');

  const facultyData = [
    { name: 'Dr. Ahmed Khan', title: 'Professor', spec: 'AI', email: 'ahmed.khan@uog.edu.pk' },
    { name: 'Dr. Sara Ali', title: 'Associate Professor', spec: 'Data Science', email: 'sara.ali@uog.edu.pk' },
    { name: 'Mr. Usman Raza', title: 'Lecturer', spec: 'Web Dev', email: 'usman.raza@uog.edu.pk' },
    { name: 'Ms. Hina Malik', title: 'Lecturer', spec: 'Cyber Security', email: 'hina.malik@uog.edu.pk' },
    { name: 'Dr. Bilal Ahmed', title: 'Assistant Professor', spec: 'SE', email: 'bilal.ahmed@uog.edu.pk' },
    { name: 'Ms. Ayesha Noor', title: 'Lecturer', spec: 'Database', email: 'ayesha.noor@uog.edu.pk' },
  ];

  const filteredFaculty = facultyData.filter(faculty => 
    faculty.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content flex-center">
          <h1>Our Faculty</h1>
          <p className="hero-tagline">Meet the experts guiding our students.</p>
        </div>
      </header>

      <main className="container">
        <div className="search-container">
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search faculty by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex-row">
          {filteredFaculty.map((faculty, index) => (
            <div className="card" key={index}>
              <img src="/images/photo.svg" alt="Photo" className="card-img" />
              <h3>{faculty.name}</h3>
              <p><strong>{faculty.title}</strong></p>
              <p>Specialization: {faculty.spec}</p>
              <a href={`mailto:${faculty.email}`} className="btn-pill btn-primary">Email</a>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
