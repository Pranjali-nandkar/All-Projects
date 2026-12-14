import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="landing-bg">
      <div className="landing-container">
        <div className="landing-title">Welcome to InternNinja</div>
        <div className="landing-divider-row">
          <div className="landing-divider" />
          <div className="landing-subtitle">Choose your portal</div>
          <div className="landing-divider" />
        </div>
        <div className="landing-card-row">
          <div className="landing-card">
            <div className="landing-card-img">
              <svg width="60" height="60" viewBox="0 0 60 60">
                <circle cx="30" cy="20" r="12" fill="#4a90e2" />
                <rect x="15" y="35" width="30" height="18" rx="6" fill="#e74c3c" />
              </svg>
            </div>
            <div className="landing-card-title">Student</div>
            <div className="landing-card-desc">Find and apply for internships</div>
            <Link to="/user/login" className="landing-card-btn">Student Portal</Link>
          </div>
          <div className="landing-card">
            <div className="landing-card-img">
              <svg width="60" height="60" viewBox="0 0 60 60">
                <circle cx="30" cy="20" r="12" fill="#4a90e2" />
                <rect x="15" y="35" width="30" height="18" rx="6" fill="#27ae60" />
              </svg>
            </div>
            <div className="landing-card-title">Company</div>
            <div className="landing-card-desc">Post internships and hire talent</div>
            <Link to="/company/login" className="landing-card-btn">Company Portal</Link>
          </div>
        </div>
        
        {/* Admin Link */}
        <div className="mt-8 text-center">
          <Link 
            to="/admin" 
            className="text-gray-500 hover:text-gray-700 text-sm underline"
          >
            Admin Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}