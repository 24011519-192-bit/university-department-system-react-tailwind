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
      <header className="min-h-[85vh] bg-gradient-to-br from-dark to-primary text-white flex flex-col md:flex-row items-center px-[5%] py-8 pt-16 md:pt-8 gap-8 text-center md:text-left">
        <div className="flex-1 flex flex-col gap-6 justify-center items-center w-full">
          <h1 className="text-white text-[2.5rem] md:text-[3.5rem] leading-[1.2] font-playfair font-bold text-center">Courses Offered</h1>
          <p className="text-[1.25rem] text-light text-center">Explore our comprehensive curriculum.</p>
        </div>
      </header>

      <main className="w-full max-w-[1200px] mx-auto p-8 flex flex-col gap-8">
        <div className="flex justify-center mb-8">
          <input 
            type="text" 
            className="w-full max-w-[500px] px-6 py-3 border-2 border-primary rounded-[50px] text-base" 
            placeholder="Search courses by name or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <table className="w-full border-collapse bg-card shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          <thead>
            <tr>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Course Code</th>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Course Name</th>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Semester</th>
            </tr>
          </thead>
          <tbody>
            {filteredCourses.map((course, index) => (
              <tr key={index} className="hover:bg-light transition-colors">
                <td className="p-4 text-left border-b border-light">{course.code}</td>
                <td className="p-4 text-left border-b border-light">{course.name}</td>
                <td className="p-4 text-left border-b border-light">{course.sem}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>

      <Footer />
    </div>
  );
}
