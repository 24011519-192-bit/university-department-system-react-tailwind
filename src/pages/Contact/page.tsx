import { useState, FormEvent } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', subject: '', message: '' });

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', subject: '', message: '' };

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

    if (!formData.subject.trim()) {
      newErrors.subject = 'This field is required';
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
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <div>
      <Navbar />
      <header className="hero">
        <div className="hero-content flex-center">
          <h1>Contact Us</h1>
          <p className="hero-tagline">We'd love to hear from you.</p>
        </div>
      </header>

      <main className="container">
        <div className="flex-row">
          <div className="card">
            <img src="/images/contact.svg" alt="Location" className="card-img" />
            <h3>Our Address</h3>
            <p>Department of Computer Science</p>
            <p>University of Gujrat, Hafiz Hayat Campus</p>
            <p>Gujrat, Punjab, Pakistan</p>
            <br />
            <p><strong>Phone:</strong> +92 53 111 222 333</p>
            <p><strong>Email:</strong> cs.dept@uog.edu.pk</p>
          </div>

          <div className="card">
            <h3>Send a Message</h3>
            <form className="validate-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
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
                <label htmlFor="email">Email</label>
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
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  className={`form-input ${errors.subject ? 'error' : ''}`}
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                />
                <span className={`error-msg ${errors.subject ? 'show-error' : ''}`}>{errors.subject}</span>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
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
              <button type="submit" className="btn-pill btn-primary">Submit</button>
            </form>
          </div>
        </div>

        <div className="section-heading">
          <h2>Faculty Emails</h2>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Designation</th>
              <th>Email Address</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Dr. Ahmed Khan</td>
              <td>Professor</td>
              <td><a href="mailto:ahmed.khan@uog.edu.pk">ahmed.khan@uog.edu.pk</a></td>
            </tr>
            <tr>
              <td>Dr. Sara Ali</td>
              <td>Associate Professor</td>
              <td><a href="mailto:sara.ali@uog.edu.pk">sara.ali@uog.edu.pk</a></td>
            </tr>
            <tr>
              <td>Mr. Usman Raza</td>
              <td>Lecturer</td>
              <td><a href="mailto:usman.raza@uog.edu.pk">usman.raza@uog.edu.pk</a></td>
            </tr>
            <tr>
              <td>Ms. Hina Malik</td>
              <td>Lecturer</td>
              <td><a href="mailto:hina.malik@uog.edu.pk">hina.malik@uog.edu.pk</a></td>
            </tr>
          </tbody>
        </table>

      </main>

      <Footer />
    </div>
  );
}
