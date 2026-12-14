import { useState, useEffect } from 'react';

export default function CompanyDashboard() {
  const [company, setCompany] = useState(null);
  const [internships, setInternships] = useState([]);
  const [showPostForm, setShowPostForm] = useState(false);
  const [newInternship, setNewInternship] = useState({
    title: '',
    requirements: '',
    skills: '',
    joiningDate: '',
    duration: '',
    companyInfo: '',
    eligibility: ''
  });

  useEffect(() => {
    // Check if company is logged in
    const loggedInCompany = JSON.parse(localStorage.getItem('loggedInCompany'));
    if (!loggedInCompany) {
      // Redirect to login if not logged in
      window.location.href = '/company/login';
      return;
    }
    setCompany(loggedInCompany);

    // Load existing internships
    const existingInternships = JSON.parse(localStorage.getItem('internships') || '[]');
    setInternships(existingInternships.filter(internship => internship.companyId === loggedInCompany.id));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewInternship(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitInternship = (e) => {
    e.preventDefault();
    
    const internshipData = {
      ...newInternship,
      id: Date.now(),
      companyId: company.id,
      companyName: company.companyName,
      postedAt: new Date().toISOString(),
      status: 'active'
    };

    const updatedInternships = [...internships, internshipData];
    setInternships(updatedInternships);
    
    // Store in localStorage
    const allInternships = JSON.parse(localStorage.getItem('internships') || '[]');
    allInternships.push(internshipData);
    localStorage.setItem('internships', JSON.stringify(allInternships));

    // Reset form
    setNewInternship({
      title: '',
      requirements: '',
      skills: '',
      joiningDate: '',
      duration: '',
      companyInfo: '',
      eligibility: ''
    });
    setShowPostForm(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('loggedInCompany');
    window.location.href = '/company/login';
  };

  if (!company) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Company Dashboard</h1>
              <p className="text-gray-600">Welcome, {company.companyName}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-2xl font-bold text-blue-600">{internships.length}</div>
            <div className="text-gray-600">Total Internships Posted</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-2xl font-bold text-green-600">
              {internships.filter(internship => internship.status === 'active').length}
            </div>
            <div className="text-gray-600">Active Internships</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-2xl font-bold text-gray-600">0</div>
            <div className="text-gray-600">Applications Received</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setShowPostForm(true)}
              className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 transition-colors"
            >
              Post New Internship
            </button>
            <button className="bg-gray-500 text-white px-6 py-3 rounded-md hover:bg-gray-600 transition-colors">
              View Applications
            </button>
          </div>
        </div>

        {/* Post Internship Form */}
        {showPostForm && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">Post New Internship</h2>
            <form onSubmit={handleSubmitInternship} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Internship Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={newInternship.title}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Software Development Intern"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Duration *
                  </label>
                  <input
                    type="text"
                    name="duration"
                    value={newInternship.duration}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 3 months, 6 months"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Requirements *
                </label>
                <textarea
                  name="requirements"
                  value={newInternship.requirements}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe the requirements for this internship"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Skills Required *
                </label>
                <textarea
                  name="skills"
                  value={newInternship.skills}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="List the skills required (e.g., JavaScript, React, Python)"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Joining Date *
                  </label>
                  <input
                    type="date"
                    name="joiningDate"
                    value={newInternship.joiningDate}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Eligibility *
                  </label>
                  <input
                    type="text"
                    name="eligibility"
                    value={newInternship.eligibility}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., B.Tech students, 3rd year onwards"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Information
                </label>
                <textarea
                  name="companyInfo"
                  value={newInternship.companyInfo}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Additional information about your company or the internship"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-green-500 text-white px-6 py-3 rounded-md hover:bg-green-600 transition-colors"
                >
                  Post Internship
                </button>
                <button
                  type="button"
                  onClick={() => setShowPostForm(false)}
                  className="bg-gray-500 text-white px-6 py-3 rounded-md hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Internships List */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">Your Internships</h2>
          </div>
          {internships.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No internships posted yet. Click "Post New Internship" to get started.
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {internships.map((internship) => (
                <div key={internship.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{internship.title}</h3>
                      <p className="text-gray-600 mt-1">Posted on {new Date(internship.postedAt).toLocaleDateString()}</p>
                      <div className="mt-2 space-y-1">
                        <p className="text-sm"><span className="font-medium">Duration:</span> {internship.duration}</p>
                        <p className="text-sm"><span className="font-medium">Joining Date:</span> {internship.joiningDate}</p>
                        <p className="text-sm"><span className="font-medium">Requirements:</span> {internship.requirements}</p>
                        <p className="text-sm"><span className="font-medium">Skills:</span> {internship.skills}</p>
                        {internship.eligibility && (
                          <p className="text-sm"><span className="font-medium">Eligibility:</span> {internship.eligibility}</p>
                        )}
                      </div>
                    </div>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                      Active
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}