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
      <header className="min-h-[85vh] bg-gradient-to-br from-dark to-primary text-white flex flex-col md:flex-row items-center px-[5%] py-8 pt-16 md:pt-8 gap-8 text-center md:text-left">
        <div className="flex-1 flex flex-col gap-6 justify-center items-center w-full">
          <h1 className="text-white text-[2.5rem] md:text-[3.5rem] leading-[1.2] font-playfair font-bold text-center">Our Faculty</h1>
          <p className="text-[1.25rem] text-light text-center">Meet the experts guiding our students.</p>
        </div>
      </header>

      <main className="w-full max-w-[1200px] mx-auto p-8 flex flex-col gap-8">
        <div className="flex justify-center mb-8">
          <input 
            type="text" 
            className="w-full max-w-[500px] px-6 py-3 border-2 border-primary rounded-[50px] text-base" 
            placeholder="Search faculty by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-col md:flex-row gap-6 flex-wrap">
          {filteredFaculty.map((faculty, index) => (
            <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]" key={index}>
              <img src="/images/photo.svg" alt="Photo" className="w-full h-[200px] object-cover rounded mb-4 bg-primary" />
              <h3 className="font-playfair text-primary text-xl font-bold mb-2">{faculty.name}</h3>
              <p className="mb-2 text-gray-700"><strong>{faculty.title}</strong></p>
              <p className="mb-4 text-gray-700">Specialization: {faculty.spec}</p>
              <a href={`mailto:${faculty.email}`} className="rounded-[50px] px-6 py-3 font-semibold cursor-pointer border-none transition-all duration-300 inline-flex justify-center items-center bg-primary text-white hover:bg-dark mt-auto">Email</a>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
