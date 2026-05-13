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

      <div className="auth-container">
        <div className="card auth-card">
          <h2 className="auth-title">University of Gujrat</h2>
          <p className="hero-tagline">Create your account</p>
          
          <form className="validate-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullname">Full Name</label>
              <input 
                type="text" 
                id="fullname" 
                name="fullname" 
                className={`form-input ${errors.fullname ? 'error' : ''}`}
                value={formData.fullname}
                onChange={e => setFormData({...formData, fullname: e.target.value})}
              />
              <span className={`error-msg ${errors.fullname ? 'show-error' : ''}`}>{errors.fullname}</span>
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
              <label htmlFor="role">Role</label>
              <select 
                id="role" 
                name="role" 
                className={`form-input ${errors.role ? 'error' : ''}`}
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value})}
              >
                <option value="">Select Role...</option>
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
                <option value="admin">Admin</option>
              </select>
              <span className={`error-msg ${errors.role ? 'show-error' : ''}`}>{errors.role}</span>
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-wrapper">
                <input 
                  type={showPassword ? "text" : "password"} 
                  id="password" 
                  name="password" 
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
                <button 
                  type="button" 
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <span className={`error-msg ${errors.password ? 'show-error' : ''}`}>{errors.password}</span>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="password-wrapper">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  id="confirmPassword" 
                  name="confirmPassword" 
                  className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                  value={formData.confirmPassword}
                  onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
                />
                <button 
                  type="button" 
                  className="toggle-password"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <span className={`error-msg ${errors.confirmPassword ? 'show-error' : ''}`}>{errors.confirmPassword}</span>
            </div>
            
            <button type="submit" className="btn-pill btn-primary">Register</button>
          </form>
          
          <p>
            Already have an account? <Link to="/login"><strong>Login here</strong></Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
