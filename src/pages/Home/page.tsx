import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <Navbar />
      <header className="min-h-[85vh] bg-gradient-to-br from-dark to-primary text-white flex flex-col md:flex-row items-center px-[5%] py-8 pt-16 md:pt-8 gap-8 text-center md:text-left">
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-white text-[2.5rem] md:text-[3.5rem] leading-[1.2] font-playfair font-bold">Department of Computer Science</h1>
          <p className="text-[1.25rem] text-light">Empowering Minds Through Technology</p>
          <div className="flex gap-4 justify-center md:justify-start">
            <Link to="/admissions" className="rounded-[50px] px-6 py-3 font-semibold cursor-pointer border-none transition-all duration-300 inline-flex justify-center items-center bg-accent text-dark hover:bg-[#e09612]">Apply Now</Link>
            <Link to="/about" className="rounded-[50px] px-6 py-3 font-semibold cursor-pointer border-none transition-all duration-300 inline-flex justify-center items-center bg-primary text-white hover:bg-dark">Learn More</Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <img src="/images/hero.svg" alt="Hero Illustration" className="max-w-full h-auto" />
        </div>
      </header>

      <section className="flex flex-wrap justify-center gap-8 py-12 bg-light">
        <div className="flex flex-col items-center text-primary flex-[1_1_200px] text-center">
          <span className="text-[2.5rem] font-bold font-playfair">500+</span>
          <span>Students</span>
        </div>
        <div className="flex flex-col items-center text-primary flex-[1_1_200px] text-center">
          <span className="text-[2.5rem] font-bold font-playfair">30+</span>
          <span>Faculty</span>
        </div>
        <div className="flex flex-col items-center text-primary flex-[1_1_200px] text-center">
          <span className="text-[2.5rem] font-bold font-playfair">20+</span>
          <span>Courses</span>
        </div>
        <div className="flex flex-col items-center text-primary flex-[1_1_200px] text-center">
          <span className="text-[2.5rem] font-bold font-playfair">10+</span>
          <span>Research Projects</span>
        </div>
      </section>

      <main className="w-full max-w-[1200px] mx-auto p-8 flex flex-col gap-8">
        
        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Quick Links</h2>
        </div>
        <div className="flex flex-col md:flex-row gap-6 flex-wrap">
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <img src="/images/gallery1.svg" alt="Resources" className="w-full h-[200px] object-cover rounded mb-4 bg-primary" />
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Student Resources</h3>
            <p className="mb-4 text-gray-700">Access study materials and portal.</p>
            <Link to="/resources" className="rounded-[50px] px-6 py-3 font-semibold cursor-pointer border-none transition-all duration-300 inline-flex justify-center items-center bg-primary text-white hover:bg-dark mt-auto">View Resources</Link>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <img src="/images/gallery2.svg" alt="Faculty" className="w-full h-[200px] object-cover rounded mb-4 bg-primary" />
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Our Faculty</h3>
            <p className="mb-4 text-gray-700">Meet our experienced educators.</p>
            <Link to="/faculty" className="rounded-[50px] px-6 py-3 font-semibold cursor-pointer border-none transition-all duration-300 inline-flex justify-center items-center bg-primary text-white hover:bg-dark mt-auto">View Faculty</Link>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <img src="/images/gallery3.svg" alt="Courses" className="w-full h-[200px] object-cover rounded mb-4 bg-primary" />
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Academic Programs</h3>
            <p className="mb-4 text-gray-700">Explore our CS curriculums.</p>
            <Link to="/courses" className="rounded-[50px] px-6 py-3 font-semibold cursor-pointer border-none transition-all duration-300 inline-flex justify-center items-center bg-primary text-white hover:bg-dark mt-auto">View Courses</Link>
          </div>
        </div>

        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Latest Announcements</h2>
        </div>
        <div className="flex flex-col md:flex-row gap-6 flex-wrap">
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Mid Exams Schedule</h3>
            <p className="text-gray-700">Exams starting from April 30th. Check portal for details.</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Final Project Submission</h3>
            <p className="text-gray-700">Deadline is May 10th for final year students.</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">AI Seminar</h3>
            <p className="text-gray-700">Join us on May 15th for an insightful AI Seminar.</p>
          </div>
        </div>

        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Upcoming Events</h2>
        </div>
        <div className="flex flex-col md:flex-row gap-6 flex-wrap">
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <img src="/images/event.svg" alt="Hackathon" className="w-full h-[200px] object-cover rounded mb-4 bg-primary" />
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Hackathon 2026</h3>
            <p className="text-gray-700">June 5</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <img src="/images/event.svg" alt="Web Dev" className="w-full h-[200px] object-cover rounded mb-4 bg-primary" />
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Web Dev Workshop</h3>
            <p className="text-gray-700">June 12</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <img src="/images/event.svg" alt="Career Fair" className="w-full h-[200px] object-cover rounded mb-4 bg-primary" />
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Career Fair</h3>
            <p className="text-gray-700">June 20</p>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
