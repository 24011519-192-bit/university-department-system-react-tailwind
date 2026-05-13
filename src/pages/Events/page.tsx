import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Events() {
  return (
    <div>
      <Navbar />
      <header className="min-h-[85vh] bg-gradient-to-br from-dark to-primary text-white flex flex-col md:flex-row items-center px-[5%] py-8 pt-16 md:pt-8 gap-8 text-center md:text-left">
        <div className="flex-1 flex flex-col gap-6 justify-center items-center w-full">
          <h1 className="text-white text-[2.5rem] md:text-[3.5rem] leading-[1.2] font-playfair font-bold text-center">Upcoming Events</h1>
          <p className="text-[1.25rem] text-light text-center">Join us for exciting activities and learning.</p>
        </div>
      </header>

      <main className="w-full max-w-[1200px] mx-auto p-8 flex flex-col gap-8">
        
        <div className="flex flex-col md:flex-row gap-6 flex-wrap">
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <img src="/images/event.svg" alt="Hackathon" className="w-full h-[200px] object-cover rounded mb-4 bg-primary" />
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Hackathon 2026</h3>
            <p className="text-gray-700"><strong>Date:</strong> June 5</p>
            <p className="text-gray-700"><strong>Venue:</strong> Main Auditorium</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <img src="/images/event.svg" alt="Web Dev" className="w-full h-[200px] object-cover rounded mb-4 bg-primary" />
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Web Dev Workshop</h3>
            <p className="text-gray-700"><strong>Date:</strong> June 12</p>
            <p className="text-gray-700"><strong>Venue:</strong> Lab 3</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <img src="/images/event.svg" alt="Career Fair" className="w-full h-[200px] object-cover rounded mb-4 bg-primary" />
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Career Fair</h3>
            <p className="text-gray-700"><strong>Date:</strong> June 20</p>
            <p className="text-gray-700"><strong>Venue:</strong> University Grounds</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <img src="/images/event.svg" alt="AI Seminar" className="w-full h-[200px] object-cover rounded mb-4 bg-primary" />
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">AI Seminar</h3>
            <p className="text-gray-700"><strong>Date:</strong> July 1</p>
            <p className="text-gray-700"><strong>Venue:</strong> Seminar Hall A</p>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
