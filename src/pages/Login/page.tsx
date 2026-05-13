import { useState, FormEvent } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { Link } from 'react-router-dom';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    let isValid = true;
    const newErrors = { email: '', password: '' };

    if (!formData.email.trim()) {
      newErrors.email = 'This field is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
      isValid = false;
    }

    if (!formData.password.trim()) {
      newErrors.password = 'This field is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      alert('Form submitted successfully!');
    }
  };

  return (
    <div>
      <Navbar />

      <div className="flex justify-center items-center min-h-[calc(100vh-160px)] p-8">
        <div className="bg-card rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.05)] border-2 border-transparent transition-all duration-300 flex flex-col flex-[1_1_300px] hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_8px_15px_rgba(0,0,0,0.1)] w-full max-w-[400px]">
          <h2 className="font-playfair text-primary text-2xl font-bold text-center mb-6">University of Gujrat</h2>
          <p className="text-[1.25rem] text-gray-600 text-center mb-6">CS Department Portal</p>
          
          <form className="w-full" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2 mb-4 w-full">
              <label htmlFor="email" className="font-semibold text-gray-700">Email</label>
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
              <label htmlFor="password" className="font-semibold text-gray-700">Password</label>
              <div className="relative flex items-center w-full">
                <input 
                  type={showPassword ? "text" : "password"} 
                  id="password" 
                  name="password" 
                  className={`p-3 border rounded font-inter w-full ${errors.password ? 'border-red-500' : 'border-[#ccc]'}`}
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
                <button 
                  type="button" 
                  className="absolute right-[10px] bg-transparent border-none cursor-pointer text-primary font-medium"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <span className={`text-red-500 text-[0.85rem] ${errors.password ? '!block' : 'hidden'}`}>{errors.password}</span>
            </div>
            
            <button type="submit" className="rounded-[50px] px-6 py-3 font-semibold cursor-pointer border-none transition-all duration-300 inline-flex justify-center items-center bg-primary text-white hover:bg-dark mt-4 w-full">Login</button>
          </form>
          
          <p className="mt-6 text-center text-gray-700">
            Don't have an account? <Link to="/register" className="text-primary hover:text-accent transition-colors"><strong>Register here</strong></Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
