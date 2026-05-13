import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Dashboard() {
  const chartData = [
    { label: 'Sem1', value: 120, heightClass: 'h-100' },
    { label: 'Sem2', value: 110, heightClass: 'h-92' },
    { label: 'Sem3', value: 95, heightClass: 'h-79' },
    { label: 'Sem4', value: 88, heightClass: 'h-73' },
    { label: 'Sem5', value: 75, heightClass: 'h-63' },
    { label: 'Sem6', value: 60, heightClass: 'h-50' }
  ];

  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content flex-center">
          <h1>Department Dashboard</h1>
        </div>
      </header>

      <main className="container">
        
        <div className="stats-row">
          <div className="card flex-center">
            <span className="stat-number">500+</span>
            <p>Total Students</p>
          </div>
          <div className="card flex-center">
            <span className="stat-number">30+</span>
            <p>Total Faculty</p>
          </div>
          <div className="card flex-center">
            <span className="stat-number">20+</span>
            <p>Total Courses</p>
          </div>
          <div className="card flex-center">
            <span className="stat-number">10+</span>
            <p>Research Projects</p>
          </div>
        </div>

        <div className="section-heading">
          <h2>Quick Actions</h2>
        </div>
        <div className="flex-row">
          <div className="card flex-center">
            <h2>👁</h2>
            <p>View All Records</p>
          </div>
          <div className="card flex-center">
            <h2>➕</h2>
            <p>Add New Record</p>
          </div>
          <div className="card flex-center">
            <h2>✏️</h2>
            <p>Update Record</p>
          </div>
          <div className="card flex-center">
            <h2>🗑</h2>
            <p>Delete Record</p>
          </div>
        </div>

        <div className="section-heading">
          <h2>Student Enrollment (Per Semester)</h2>
        </div>
        <div className="card">
          <div className="chart-container">
            {chartData.map((item, index) => (
              <div key={index} className="chart-bar-wrapper">
                <div className={`chart-bar ${item.heightClass}`} title={`${item.value} Students`}></div>
                <div className="chart-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="section-heading">
          <h2>Recent Activity</h2>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Action</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#1001</td>
              <td>Ali Raza</td>
              <td>Course Registration</td>
              <td>2026-05-08</td>
              <td><strong>Approved</strong></td>
            </tr>
            <tr>
              <td>#1002</td>
              <td>Sara Ahmed</td>
              <td>Fee Submission</td>
              <td>2026-05-08</td>
              <td><strong>Pending</strong></td>
            </tr>
            <tr>
              <td>#1003</td>
              <td>Usman Khan</td>
              <td>Profile Update</td>
              <td>2026-05-07</td>
              <td><strong>Completed</strong></td>
            </tr>
            <tr>
              <td>#1004</td>
              <td>Ayesha Noor</td>
              <td>Library Access</td>
              <td>2026-05-07</td>
              <td><strong>Approved</strong></td>
            </tr>
            <tr>
              <td>#1005</td>
              <td>Bilal Hussain</td>
              <td>Hostel Request</td>
              <td>2026-05-06</td>
              <td><strong>Rejected</strong></td>
            </tr>
            <tr>
              <td>#1006</td>
              <td>Hina Malik</td>
              <td>Course Registration</td>
              <td>2026-05-06</td>
              <td><strong>Approved</strong></td>
            </tr>
          </tbody>
        </table>

      </main>

      <Footer />
    </div>
  );
}
