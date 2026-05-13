import { useState, FormEvent } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Admissions() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'This field is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'This field is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'This field is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      alert('Form submitted successfully!');
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content flex-center">
          <h1>Admissions</h1>
          <p className="hero-tagline">Start your journey in Computer Science.</p>
        </div>
      </header>

      <main className="container">
        
        <div className="section-heading">
          <h2>Requirements & Process</h2>
        </div>
        <div className="flex-row">
          <div className="card">
            <h3>Eligibility Requirements</h3>
            <p>- Minimum 60% marks in Intermediate (FSc/ICS) or equivalent.</p>
            <p>- Valid entry test score (NTS or UOG Entry Test).</p>
          </div>
          <div className="card">
            <h3>Process Steps</h3>
            <p>1. Fill out the online application.</p>
            <p>2. Submit required documents.</p>
            <p>3. Appear for the entry test.</p>
            <p>4. Check merit list and pay fees.</p>
          </div>
        </div>

        <div className="section-heading">
          <h2>Important Deadlines</h2>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Application Deadline</td>
              <td>August 15, 2026</td>
            </tr>
            <tr>
              <td>Entry Test</td>
              <td>August 22, 2026</td>
            </tr>
            <tr>
              <td>First Merit List</td>
              <td>September 1, 2026</td>
            </tr>
            <tr>
              <td>Commencement of Classes</td>
              <td>September 15, 2026</td>
            </tr>
          </tbody>
        </table>

        <div className="section-heading">
          <h2>Admission Inquiry</h2>
        </div>
        <div className="card flex-center">
          <form className="validate-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                className={`form-input ${errors.name ? 'error' : ''}`}
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <span className={`error-msg ${errors.name ? 'show-error' : ''}`}>{errors.name}</span>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                className={`form-input ${errors.email ? 'error' : ''}`}
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
              <span className={`error-msg ${errors.email ? 'show-error' : ''}`}>{errors.email}</span>
            </div>
            <div className="form-group">
              <label htmlFor="message">Your Inquiry</label>
              <textarea 
                id="message" 
                name="message" 
                className={`form-input ${errors.message ? 'error' : ''}`} 
                rows={4}
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
              ></textarea>
              <span className={`error-msg ${errors.message ? 'show-error' : ''}`}>{errors.message}</span>
            </div>
            <button type="submit" className="btn-pill btn-primary">Send Inquiry</button>
          </form>
        </div>

      </main>

      <Footer />
    </div>
  );
}
