import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function About() {
  return (
    <div>
      <Navbar />
      <header className="min-h-[85vh] bg-gradient-to-br from-dark to-primary text-white flex flex-col md:flex-row items-center px-[5%] py-8 pt-16 md:pt-8 gap-8 text-center md:text-left">
        <div className="flex-1 flex flex-col gap-6 justify-center items-center w-full">
          <h1 className="text-white text-[2.5rem] md:text-[3.5rem] leading-[1.2] font-playfair font-bold text-center">About the Department</h1>
          <p className="text-[1.25rem] text-light text-center">Learn about our history and achievements.</p>
        </div>
      </header>

      <main className="w-full max-w-[1200px] mx-auto p-8 flex flex-col gap-8">
        
        <div className="flex flex-col md:flex-row gap-6 flex-wrap">
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5 text-center">Our Mission</h3>
            <p className="text-gray-700">To produce highly skilled computer science professionals who are equipped with the knowledge and capabilities to solve complex real-world problems.</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5 text-center">Our Vision</h3>
            <p className="text-gray-700">To be recognized globally as a premier center of excellence in computer science education, research, and innovation.</p>
          </div>
        </div>

        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Department History</h2>
        </div>
        <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
          <p className="text-gray-700">The Department of Computer Science at the University of Gujrat was established to cater to the growing need for IT professionals. Over the years, we have grown significantly, producing top-tier graduates who are leading the tech industry both locally and internationally.</p>
        </div>

        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Key Achievements</h2>
        </div>
        <div className="flex flex-col md:flex-row gap-6 flex-wrap">
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Top Graduates</h3>
            <p className="text-gray-700">Consistently producing gold medalists at national tech competitions.</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Research Impact</h3>
            <p className="text-gray-700">Over 100+ publications in recognized international journals.</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Industry Collaboration</h3>
            <p className="text-gray-700">Strong ties with software houses for student internships.</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Events & Workshops</h3>
            <p className="text-gray-700">Hosting annual tech fests and multiple skill development workshops.</p>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
