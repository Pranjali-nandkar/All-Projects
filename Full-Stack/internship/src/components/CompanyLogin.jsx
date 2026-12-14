import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function CompanyLogin() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showStatus, setShowStatus] = useState(false);
  const [companyStatus, setCompanyStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) {
      setError('');
    }
  };

  const checkCompanyStatus = (email) => {
    const registrations = JSON.parse(localStorage.getItem('companyRegistrations') || '[]');
    return registrations.find(reg => reg.email === email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if company exists and get their status
      const companyRegistration = checkCompanyStatus(formData.email);
      
      if (!companyRegistration) {
        setError('No registration found with this email. Please register first.');
        setIsLoading(false);
        return;
      }

      // Check if company is approved
      if (companyRegistration.status === 'pending') {
        setCompanyStatus('pending');
        setShowStatus(true);
        setIsLoading(false);
        return;
      }

      if (companyRegistration.status === 'rejected') {
        setCompanyStatus('rejected');
        setShowStatus(true);
        setIsLoading(false);
        return;
      }

      if (companyRegistration.status === 'approved') {
        // Verify password (in real app, this would be hashed)
        if (companyRegistration.password === formData.password) {
          // Store login state
          localStorage.setItem('loggedInCompany', JSON.stringify({
            id: companyRegistration.id,
            companyName: companyRegistration.companyName,
            email: companyRegistration.email
          }));
          
          // Redirect to dashboard (in real app, this would use React Router)
          window.location.href = '/company/dashboard';
        } else {
          setError('Invalid password');
        }
      }
    } catch (error) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (showStatus) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
          {companyStatus === 'pending' ? (
            <>
              <div className="text-yellow-500 text-6xl mb-4">⏳</div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Registration Pending</h2>
              <div className="text-gray-600 mb-6">
                <p className="mb-2">Your company registration is currently under review.</p>
                <p className="mb-2">We are verifying your registration certificate and will notify you via email once approved.</p>
                <p className="text-sm text-gray-500">This process typically takes 1-2 business days.</p>
              </div>
            </>
          ) : (
            <>
              <div className="text-red-500 text-6xl mb-4">❌</div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Registration Rejected</h2>
              <div className="text-gray-600 mb-6">
                <p className="mb-2">Your company registration has been rejected.</p>
                <p className="mb-2">This may be due to invalid documentation or other verification issues.</p>
                <p className="text-sm text-gray-500">Please contact support for more information.</p>
              </div>
            </>
          )}
          
          <button 
            onClick={() => {
              setShowStatus(false);
              setCompanyStatus(null);
              setFormData({ email: '', password: '' });
            }}
            className="inline-block bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Company Login</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email address"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password *
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full p-3 rounded-md text-white font-medium transition-colors ${
              isLoading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-500 hover:bg-blue-600'
            }`}
          >
            {isLoading ? 'Checking...' : 'Login'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link 
            to="/company/register" 
            className="text-blue-500 hover:text-blue-600 text-sm"
          >
            Don't have an account? Register
          </Link>
        </div>
      </div>
    </div>
  );
}