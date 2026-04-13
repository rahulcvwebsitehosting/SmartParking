
import React, { useState, useEffect } from 'react';
import { UserRole } from '../types';
import { useAuth } from '../context/AuthContext';

interface AuthViewProps {
  type: 'login' | 'register';
  onNavigate: (view: string) => void;
}

const AuthView: React.FC<AuthViewProps> = ({ type, onNavigate }) => {
  const { login, signup } = useAuth();
  const [role, setRole] = useState<UserRole>(UserRole.DRIVER);
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone: string) => /^\d{10}$/.test(phone);
  const validatePassword = (pass: string) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(pass);

  useEffect(() => {
    const errors: Record<string, string> = {};
    if (type === 'register') {
      if (fullName && fullName.length < 3) errors.fullName = 'Name too short';
      if (email && !validateEmail(email)) errors.email = 'Invalid email format';
      if (phone && !validatePhone(phone)) errors.phone = 'Must be 10 digits';
      if (password && !validatePassword(password)) errors.password = 'Min 8 chars, 1 upper, 1 lower, 1 number';
      if (confirmPassword && password !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
    }
    setFieldErrors(errors);
  }, [type, fullName, email, phone, password, confirmPassword]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (type === 'login') {
      const user = login(email, password);
      if (user) {
        onNavigate('home');
      } else {
        setError('Invalid credentials. Try rajesh@gmail.com / Password123');
      }
    } else {
      if (Object.keys(fieldErrors).length > 0 || !termsAccepted) return;
      signup({ email, fullName, phone, role, password });
      onNavigate('home');
    }
  };

  const isFormValid = type === 'login' 
    ? (email && password) 
    : (fullName && email && phone && password && confirmPassword && termsAccepted && Object.keys(fieldErrors).length === 0);

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-gray-50 font-['Inter']">
      <div className="w-full max-w-[500px] bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">
            {type === 'login' ? 'Welcome Back' : 'Join ParkSmart'}
          </h2>
          <p className="text-gray-500 mt-2">
            {type === 'login' ? 'Log in to manage your parking' : 'Turn your land into passive income'}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 border border-red-100 flex items-center gap-2">
            <span className="text-lg">⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {type === 'register' && (
            <>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">I want to be a:</label>
                <div className="flex gap-4 mb-6">
                  <label className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all cursor-pointer ${role === UserRole.DRIVER ? 'border-[#1E3A8A] bg-blue-50 text-[#1E3A8A]' : 'border-gray-100 text-gray-400'}`}>
                    <input type="radio" name="role" className="hidden" onChange={() => setRole(UserRole.DRIVER)} checked={role === UserRole.DRIVER} />
                    <span>🚗 Driver</span>
                  </label>
                  <label className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all cursor-pointer ${role === UserRole.LANDOWNER ? 'border-[#1E3A8A] bg-blue-50 text-[#1E3A8A]' : 'border-gray-100 text-gray-400'}`}>
                    <input type="radio" name="role" className="hidden" onChange={() => setRole(UserRole.LANDOWNER)} checked={role === UserRole.LANDOWNER} />
                    <span>🏞️ Landowner</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`w-full h-12 px-4 border rounded-xl focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent outline-none transition-all ${fieldErrors.fullName ? 'border-red-300' : 'border-gray-200'}`}
                  placeholder="Rahul Sharma"
                />
                {fieldErrors.fullName && <p className="text-red-500 text-xs mt-1">{fieldErrors.fullName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                <div className="flex">
                  <span className="h-12 bg-gray-50 border border-gray-200 px-4 flex items-center rounded-l-xl text-gray-500 border-r-0">+91</span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`flex-1 h-12 px-4 border rounded-r-xl focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent outline-none transition-all ${fieldErrors.phone ? 'border-red-300' : 'border-gray-200'}`}
                    placeholder="9876543210"
                  />
                </div>
                {fieldErrors.phone && <p className="text-red-500 text-xs mt-1">{fieldErrors.phone}</p>}
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full h-12 px-4 border rounded-xl focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent outline-none transition-all ${fieldErrors.email ? 'border-red-300' : 'border-gray-200'}`}
              placeholder="user@example.com"
            />
            {fieldErrors.email && <p className="text-red-500 text-xs mt-1">{fieldErrors.email}</p>}
          </div>

          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
            <input
              required
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full h-12 px-4 border rounded-xl focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent outline-none transition-all ${fieldErrors.password ? 'border-red-300' : 'border-gray-200'}`}
              placeholder="••••••••"
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-[38px] text-gray-400 hover:text-gray-600"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
            {fieldErrors.password && <p className="text-red-500 text-xs mt-1">{fieldErrors.password}</p>}
          </div>

          {type === 'register' && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Confirm Password</label>
              <input
                required
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`w-full h-12 px-4 border rounded-xl focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent outline-none transition-all ${fieldErrors.confirmPassword ? 'border-red-300' : 'border-gray-200'}`}
                placeholder="••••••••"
              />
              {fieldErrors.confirmPassword && <p className="text-red-500 text-xs mt-1">{fieldErrors.confirmPassword}</p>}
            </div>
          )}

          <div className="flex items-center justify-between py-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-4 h-4 rounded text-[#1E3A8A] focus:ring-[#1E3A8A]"
                checked={type === 'login' ? rememberMe : termsAccepted}
                onChange={(e) => type === 'login' ? setRememberMe(e.target.checked) : setTermsAccepted(e.target.checked)}
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                {type === 'login' ? 'Remember Me' : (
                  <>I accept the <a href="#" className="text-[#1E3A8A] font-semibold underline">Terms & Conditions</a></>
                )}
              </span>
            </label>
            {type === 'login' && (
              <button type="button" className="text-sm text-[#1E3A8A] font-semibold hover:underline">Forgot Password?</button>
            )}
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className={`w-full h-14 bg-gradient-to-r from-[#1E3A8A] to-[#3B82F6] text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20 mt-4 active:scale-[0.98] ${!isFormValid ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-blue-900/40 hover:-translate-y-0.5'}`}
          >
            {type === 'login' ? 'Log In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-gray-100 text-center">
          <p className="text-gray-500">
            {type === 'login' ? "Don't have an account?" : 'Already have an account?'}
            <button
              onClick={() => onNavigate(type === 'login' ? 'register' : 'login')}
              className="ml-2 text-[#1E3A8A] font-bold hover:underline"
            >
              {type === 'login' ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthView;
