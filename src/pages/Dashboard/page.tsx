import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Dashboard() {
  const chartData = [
    { label: 'Sem1', value: 120, heightClass: 'h-[100%]' },
    { label: 'Sem2', value: 110, heightClass: 'h-[92%]' },
    { label: 'Sem3', value: 95, heightClass: 'h-[79%]' },
    { label: 'Sem4', value: 88, heightClass: 'h-[73%]' },
    { label: 'Sem5', value: 75, heightClass: 'h-[63%]' },
    { label: 'Sem6', value: 60, heightClass: 'h-[50%]' }
  ];

  return (
    <div>
      <Navbar />
      <header className="min-h-[85vh] bg-gradient-to-br from-dark to-primary text-white flex flex-col md:flex-row items-center px-[5%] py-8 pt-16 md:pt-8 gap-8 text-center md:text-left">
        <div className="flex-1 flex flex-col gap-6 justify-center items-center w-full">
          <h1 className="text-white text-[2.5rem] md:text-[3.5rem] leading-[1.2] font-playfair font-bold text-center">Department Dashboard</h1>
        </div>
      </header>

      <main className="w-full max-w-[1200px] mx-auto p-8 flex flex-col gap-8">
        
        <div className="flex gap-6 mb-8 flex-wrap">
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)] justify-center items-center">
            <span className="text-[2.5rem] font-bold text-primary mb-2">500+</span>
            <p className="text-gray-700">Total Students</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)] justify-center items-center">
            <span className="text-[2.5rem] font-bold text-primary mb-2">30+</span>
            <p className="text-gray-700">Total Faculty</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)] justify-center items-center">
            <span className="text-[2.5rem] font-bold text-primary mb-2">20+</span>
            <p className="text-gray-700">Total Courses</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)] justify-center items-center">
            <span className="text-[2.5rem] font-bold text-primary mb-2">10+</span>
            <p className="text-gray-700">Research Projects</p>
          </div>
        </div>

        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Quick Actions</h2>
        </div>
        <div className="flex flex-col md:flex-row gap-6 flex-wrap">
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)] justify-center items-center cursor-pointer">
            <h2 className="text-4xl mb-4">👁</h2>
            <p className="text-gray-700 font-semibold">View All Records</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)] justify-center items-center cursor-pointer">
            <h2 className="text-4xl mb-4">➕</h2>
            <p className="text-gray-700 font-semibold">Add New Record</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)] justify-center items-center cursor-pointer">
            <h2 className="text-4xl mb-4">✏️</h2>
            <p className="text-gray-700 font-semibold">Update Record</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)] justify-center items-center cursor-pointer">
            <h2 className="text-4xl mb-4">🗑</h2>
            <p className="text-gray-700 font-semibold">Delete Record</p>
          </div>
        </div>

        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Student Enrollment (Per Semester)</h2>
        </div>
        <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
          <div className="flex items-end justify-around h-[300px] mt-8 pt-4 border-b-2 border-[#eee]">
            {chartData.map((item, index) => (
              <div key={index} className="flex flex-col items-center flex-1 h-full justify-end group">
                <div className={`w-[40px] bg-primary transition-all duration-300 rounded-t cursor-pointer group-hover:bg-accent ${item.heightClass}`} title={`${item.value} Students`}></div>
                <div className="mt-2 font-semibold text-[0.85rem] text-primary">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Recent Activity</h2>
        </div>
        <table className="w-full border-collapse bg-card shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          <thead>
            <tr>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">ID</th>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Name</th>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Action</th>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Date</th>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">#1001</td>
              <td className="p-4 text-left border-b border-light">Ali Raza</td>
              <td className="p-4 text-left border-b border-light">Course Registration</td>
              <td className="p-4 text-left border-b border-light">2026-05-08</td>
              <td className="p-4 text-left border-b border-light"><strong className="text-green-600">Approved</strong></td>
            </tr>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">#1002</td>
              <td className="p-4 text-left border-b border-light">Sara Ahmed</td>
              <td className="p-4 text-left border-b border-light">Fee Submission</td>
              <td className="p-4 text-left border-b border-light">2026-05-08</td>
              <td className="p-4 text-left border-b border-light"><strong className="text-yellow-600">Pending</strong></td>
            </tr>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">#1003</td>
              <td className="p-4 text-left border-b border-light">Usman Khan</td>
              <td className="p-4 text-left border-b border-light">Profile Update</td>
              <td className="p-4 text-left border-b border-light">2026-05-07</td>
              <td className="p-4 text-left border-b border-light"><strong className="text-blue-600">Completed</strong></td>
            </tr>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">#1004</td>
              <td className="p-4 text-left border-b border-light">Ayesha Noor</td>
              <td className="p-4 text-left border-b border-light">Library Access</td>
              <td className="p-4 text-left border-b border-light">2026-05-07</td>
              <td className="p-4 text-left border-b border-light"><strong className="text-green-600">Approved</strong></td>
            </tr>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">#1005</td>
              <td className="p-4 text-left border-b border-light">Bilal Hussain</td>
              <td className="p-4 text-left border-b border-light">Hostel Request</td>
              <td className="p-4 text-left border-b border-light">2026-05-06</td>
              <td className="p-4 text-left border-b border-light"><strong className="text-red-600">Rejected</strong></td>
            </tr>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">#1006</td>
              <td className="p-4 text-left border-b border-light">Hina Malik</td>
              <td className="p-4 text-left border-b border-light">Course Registration</td>
              <td className="p-4 text-left border-b border-light">2026-05-06</td>
              <td className="p-4 text-left border-b border-light"><strong className="text-green-600">Approved</strong></td>
            </tr>
          </tbody>
        </table>

      </main>

      <Footer />
    </div>
  );
}
