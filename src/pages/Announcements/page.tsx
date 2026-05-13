import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

function AccordionItem({ title, content }: { title: string, content: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-light mb-4 rounded bg-card overflow-hidden">
      <div className="p-4 bg-light cursor-pointer flex justify-between items-center font-semibold text-primary" onClick={() => setIsOpen(!isOpen)}>
        <span>{title}</span>
        <span className="font-bold">{isOpen ? '−' : '+'}</span>
      </div>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'p-4 max-h-[500px]' : 'p-0 max-h-0'}`}>
        <p className="text-gray-700">{content}</p>
      </div>
    </div>
  );
}

export default function Announcements() {
  return (
    <div>
      <Navbar />
      <header className="min-h-[85vh] bg-gradient-to-br from-dark to-primary text-white flex flex-col md:flex-row items-center px-[5%] py-8 pt-16 md:pt-8 gap-8 text-center md:text-left">
        <div className="flex-1 flex flex-col gap-6 justify-center items-center w-full">
          <h1 className="text-white text-[2.5rem] md:text-[3.5rem] leading-[1.2] font-playfair font-bold text-center">Announcements</h1>
          <p className="text-[1.25rem] text-light text-center">Stay updated with the latest news.</p>
        </div>
      </header>

      <main className="w-full max-w-[1200px] mx-auto p-8 flex flex-col gap-8">
        <AccordionItem 
          title="April 30 - Mid Exams Schedule" 
          content="The mid term examinations will commence on April 30th. Please check the student portal to download your specific date sheet." 
        />
        <AccordionItem 
          title="May 10 - Final Project Submission" 
          content="All final year students are required to submit their project documentation and code by May 10th. Late submissions will not be entertained." 
        />
        <AccordionItem 
          title="May 15 - AI Seminar" 
          content="We are hosting a seminar on the future of Artificial Intelligence in the main auditorium. Attendance is highly encouraged for all senior students." 
        />
        <AccordionItem 
          title="June 1 - Internship Opportunities" 
          content="The placement office has compiled a new list of summer internship opportunities. Check the resources section to apply." 
        />
      </main>

      <Footer />
    </div>
  );
}
