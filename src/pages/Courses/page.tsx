import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Courses() {
  const [searchTerm, setSearchTerm] = useState('');

  const courseData = [
    { code: 'CS101', name: 'Introduction to Computing', sem: 'Sem1' },
    { code: 'CS102', name: 'Programming Fundamentals', sem: 'Sem1' },
    { code: 'CS201', name: 'Data Structures', sem: 'Sem2' },
    { code: 'CS202', name: 'Object Oriented Programming', sem: 'Sem2' },
    { code: 'CS301', name: 'Database Systems', sem: 'Sem3' },
    { code: 'CS302', name: 'Operating Systems', sem: 'Sem3' },
    { code: 'CS401', name: 'Software Engineering', sem: 'Sem4' },
    { code: 'CS402', name: 'Computer Networks', sem: 'Sem4' },
    { code: 'CS501', name: 'Artificial Intelligence', sem: 'Sem5' },
    { code: 'CS502', name: 'Web Development', sem: 'Sem5' },
  ];

  const filteredCourses = courseData.filter(course => 
    `${course.code} ${course.name} ${course.sem}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content flex-center">
          <h1>Courses Offered</h1>
          <p className="hero-tagline">Explore our comprehensive curriculum.</p>
        </div>
      </header>

      <main className="container">
        <div className="search-container">
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search courses by name or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Course Code</th>
              <th>Course Name</th>
              <th>Semester</th>
            </tr>
          </thead>
          <tbody>
            {filteredCourses.map((course, index) => (
              <tr key={index}>
                <td>{course.code}</td>
                <td>{course.name}</td>
                <td>{course.sem}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>

      <Footer />
    </div>
  );
}
