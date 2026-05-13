import { useState, FormEvent } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { Link } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({ fullname: '', email: '', role: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({ fullname: '', email: '', role: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validate = () => {
    let isValid = true;
    const newErrors = { fullname: '', email: '', role: '', password: '', confirmPassword: '' };

    if (!formData.fullname.trim()) {
      newErrors.fullname = 'This field is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'This field is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
      isValid = false;
    }

    if (!formData.role) {
      newErrors.role = 'This field is required';
      isValid = false;
    }

    if (!formData.password.trim()) {
      newErrors.password = 'This field is required';
      isValid = false;
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'This field is required';
      isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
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
          <p className="text-[1.25rem] text-gray-600 text-center mb-6">Create your account</p>
          
          <form className="w-full" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2 mb-4 w-full">
              <label htmlFor="fullname" className="font-semibold text-gray-700">Full Name</label>
              <input 
                type="text" 
                id="fullname" 
                name="fullname" 
                className={`p-3 border rounded font-inter w-full ${errors.fullname ? 'border-red-500' : 'border-[#ccc]'}`}
                value={formData.fullname}
                onChange={e => setFormData({...formData, fullname: e.target.value})}
              />
              <span className={`text-red-500 text-[0.85rem] ${errors.fullname ? '!block' : 'hidden'}`}>{errors.fullname}</span>
            </div>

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
              <label htmlFor="role" className="font-semibold text-gray-700">Role</label>
              <select 
                id="role" 
                name="role" 
                className={`p-3 border rounded font-inter w-full ${errors.role ? 'border-red-500' : 'border-[#ccc]'}`}
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value})}
              >
                <option value="">Select Role...</option>
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
                <option value="admin">Admin</option>
              </select>
              <span className={`text-red-500 text-[0.85rem] ${errors.role ? '!block' : 'hidden'}`}>{errors.role}</span>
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

            <div className="flex flex-col gap-2 mb-4 w-full">
              <label htmlFor="confirmPassword" className="font-semibold text-gray-700">Confirm Password</label>
              <div className="relative flex items-center w-full">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  id="confirmPassword" 
                  name="confirmPassword" 
                  className={`p-3 border rounded font-inter w-full ${errors.confirmPassword ? 'border-red-500' : 'border-[#ccc]'}`}
                  value={formData.confirmPassword}
                  onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
                />
                <button 
                  type="button" 
                  className="absolute right-[10px] bg-transparent border-none cursor-pointer text-primary font-medium"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <span className={`text-red-500 text-[0.85rem] ${errors.confirmPassword ? '!block' : 'hidden'}`}>{errors.confirmPassword}</span>
            </div>
            
            <button type="submit" className="rounded-[50px] px-6 py-3 font-semibold cursor-pointer border-none transition-all duration-300 inline-flex justify-center items-center bg-primary text-white hover:bg-dark mt-4 w-full">Register</button>
          </form>
          
          <p className="mt-6 text-center text-gray-700">
            Already have an account? <Link to="/login" className="text-primary hover:text-accent transition-colors"><strong>Login here</strong></Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
