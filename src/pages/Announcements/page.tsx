import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

function AccordionItem({ title, content }: { title: string, content: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="accordion-item">
      <div className="accordion-header" onClick={() => setIsOpen(!isOpen)}>
        <span>{title}</span>
        <span className="accordion-icon">{isOpen ? '−' : '+'}</span>
      </div>
      <div className={`accordion-body ${isOpen ? 'open' : ''}`}>
        <p>{content}</p>
      </div>
    </div>
  );
}

export default function Announcements() {
  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content flex-center">
          <h1>Announcements</h1>
          <p className="hero-tagline">Stay updated with the latest news.</p>
        </div>
      </header>

      <main className="container">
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
