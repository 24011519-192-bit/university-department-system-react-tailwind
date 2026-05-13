import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Research() {
  return (
    <div>
      <Navbar />
      <header className="min-h-[85vh] bg-gradient-to-br from-dark to-primary text-white flex flex-col md:flex-row items-center px-[5%] py-8 pt-16 md:pt-8 gap-8 text-center md:text-left">
        <div className="flex-1 flex flex-col gap-6 justify-center items-center w-full">
          <h1 className="text-white text-[2.5rem] md:text-[3.5rem] leading-[1.2] font-playfair font-bold text-center">Research & Innovation</h1>
          <p className="text-[1.25rem] text-light text-center">Pioneering solutions for tomorrow.</p>
        </div>
      </header>

      <main className="w-full max-w-[1200px] mx-auto p-8 flex flex-col gap-8">
        
        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Ongoing Projects</h2>
        </div>
        <div className="flex flex-col md:flex-row gap-6 flex-wrap">
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">AI Health System</h3>
            <p className="text-gray-700">Developing an intelligent diagnostic system for rural clinics.</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Smart City</h3>
            <p className="text-gray-700">IoT solutions for optimal traffic and waste management.</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Cyber Security Framework</h3>
            <p className="text-gray-700">Robust defense mechanisms against zero-day exploits.</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Cloud Computing Optimization</h3>
            <p className="text-gray-700">Resource allocation algorithms to reduce latency and cost.</p>
          </div>
        </div>

        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Recent Publications</h2>
        </div>
        <table className="w-full border-collapse bg-card shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          <thead>
            <tr>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Year</th>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Title</th>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Authors</th>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Journal</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">2025</td>
              <td className="p-4 text-left border-b border-light">Machine Learning in Healthcare</td>
              <td className="p-4 text-left border-b border-light">Dr. Ahmed Khan, Dr. Sara Ali</td>
              <td className="p-4 text-left border-b border-light">IEEE Access</td>
            </tr>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">2025</td>
              <td className="p-4 text-left border-b border-light">Optimized Cloud Storage</td>
              <td className="p-4 text-left border-b border-light">Dr. Bilal Ahmed</td>
              <td className="p-4 text-left border-b border-light">Journal of Cloud Computing</td>
            </tr>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">2024</td>
              <td className="p-4 text-left border-b border-light">IoT Framework for Smart Cities</td>
              <td className="p-4 text-left border-b border-light">Ms. Hina Malik</td>
              <td className="p-4 text-left border-b border-light">IoT Journal</td>
            </tr>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">2024</td>
              <td className="p-4 text-left border-b border-light">Advances in Cyber Security</td>
              <td className="p-4 text-left border-b border-light">Mr. Usman Raza</td>
              <td className="p-4 text-left border-b border-light">Security & Privacy</td>
            </tr>
          </tbody>
        </table>

      </main>

      <Footer />
    </div>
  );
}
