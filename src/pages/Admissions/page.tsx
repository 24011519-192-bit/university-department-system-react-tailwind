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
      <header className="min-h-[85vh] bg-gradient-to-br from-dark to-primary text-white flex flex-col md:flex-row items-center px-[5%] py-8 pt-16 md:pt-8 gap-8 text-center md:text-left">
        <div className="flex-1 flex flex-col gap-6 justify-center items-center w-full">
          <h1 className="text-white text-[2.5rem] md:text-[3.5rem] leading-[1.2] font-playfair font-bold text-center">Admissions</h1>
          <p className="text-[1.25rem] text-light text-center">Start your journey in Computer Science.</p>
        </div>
      </header>

      <main className="w-full max-w-[1200px] mx-auto p-8 flex flex-col gap-8">
        
        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Requirements & Process</h2>
        </div>
        <div className="flex flex-col md:flex-row gap-6 flex-wrap">
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Eligibility Requirements</h3>
            <p className="mb-2 text-gray-700">- Minimum 60% marks in Intermediate (FSc/ICS) or equivalent.</p>
            <p className="text-gray-700">- Valid entry test score (NTS or UOG Entry Test).</p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)]">
            <h3 className="font-playfair text-primary text-xl font-bold mb-2">Process Steps</h3>
            <p className="mb-2 text-gray-700">1. Fill out the online application.</p>
            <p className="mb-2 text-gray-700">2. Submit required documents.</p>
            <p className="mb-2 text-gray-700">3. Appear for the entry test.</p>
            <p className="text-gray-700">4. Check merit list and pay fees.</p>
          </div>
        </div>

        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Important Deadlines</h2>
        </div>
        <table className="w-full border-collapse bg-card shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          <thead>
            <tr>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Event</th>
              <th className="p-4 text-left border-b border-light bg-primary text-white font-bold">Date</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">Application Deadline</td>
              <td className="p-4 text-left border-b border-light">August 15, 2026</td>
            </tr>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">Entry Test</td>
              <td className="p-4 text-left border-b border-light">August 22, 2026</td>
            </tr>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">First Merit List</td>
              <td className="p-4 text-left border-b border-light">September 1, 2026</td>
            </tr>
            <tr className="hover:bg-light transition-colors">
              <td className="p-4 text-left border-b border-light">Commencement of Classes</td>
              <td className="p-4 text-left border-b border-light">September 15, 2026</td>
            </tr>
          </tbody>
        </table>

        <div className="text-center mb-8 relative flex flex-col items-center after:content-[''] after:w-[60px] after:h-[3px] after:bg-primary after:mt-2.5">
          <h2 className="font-playfair text-primary text-2xl font-bold">Admission Inquiry</h2>
        </div>
        <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)] justify-center items-center">
          <form className="w-full max-w-[500px]" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2 mb-4 w-full">
              <label htmlFor="name" className="font-semibold text-gray-700">Full Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                className={`p-3 border rounded font-inter w-full ${errors.name ? 'border-red-500' : 'border-[#ccc]'}`}
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <span className={`text-red-500 text-[0.85rem] ${errors.name ? '!block' : 'hidden'}`}>{errors.name}</span>
            </div>
            <div className="flex flex-col gap-2 mb-4 w-full">
              <label htmlFor="email" className="font-semibold text-gray-700">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                className={`p-3 border rounded font-inter w-full ${errors.email ? 'border-red-500' : 'border-[#ccc]'}`}
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
              <span className={`text-red-500 text-[0.85rem] ${errors.email ? '!block' : 'hidden'}`}>{errors.email}</span>
            </div>
            <div className="flex flex-col gap-2 mb-4 w-full">
              <label htmlFor="message" className="font-semibold text-gray-700">Your Inquiry</label>
              <textarea 
                id="message" 
                name="message" 
                className={`p-3 border rounded font-inter w-full ${errors.message ? 'border-red-500' : 'border-[#ccc]'}`} 
                rows={4}
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
              ></textarea>
              <span className={`text-red-500 text-[0.85rem] ${errors.message ? '!block' : 'hidden'}`}>{errors.message}</span>
            </div>
            <button type="submit" className="rounded-[50px] px-6 py-3 font-semibold cursor-pointer border-none transition-all duration-300 inline-flex justify-center items-center bg-primary text-white hover:bg-dark w-full">Send Inquiry</button>
          </form>
        </div>

      </main>

      <Footer />
    </div>
  );
}
