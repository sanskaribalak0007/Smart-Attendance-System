import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios'; // Import your Axios instance
import { toast } from 'react-toastify'; // Import toast for notifications

const Dashboard = () => {
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userEmail, setUserEmail] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State for hamburger menu

  useEffect(() => {
    const fetchStudentProfile = async () => {
      const token = localStorage.getItem('token');
      const email = localStorage.getItem('userEmail');

      // If no token or email, immediately redirect to login
      if (!token || !email) {
        toast.error('You need to be logged in to view the dashboard.');
        setLoading(false);
        navigate('/'); // Redirect to login immediately
        return;
      }
      setUserEmail(email);

      try {
        // Call backend to fetch student data based on email
        const response = await API.get(`/students/profile?email=${email}`, {
          baseURL: 'http://localhost:5000/api', // Base URL for Student API
          headers: {
            'Authorization': `Bearer ${token}` // Include JWT token for authentication
          }
        });

        if (response.data && response.data.student) {
          setStudentData(response.data.student);
          // Optional: You can remove this toast if you don't want a success message every time dashboard loads
          // toast.success('Student profile loaded successfully!'); 
        } else {
          // If response is successful but no student data found, assume profile is incomplete
          setError('Student profile not found or incomplete.');
          toast.info('Your student profile is not complete. Please complete registration.');
          navigate('/student'); // Redirect to student registration immediately
        }
      } catch (err) {
        console.error('Error fetching student profile:', err);
        if (err.response && err.response.status === 401) {
          toast.error('Session expired. Please log in again.');
          localStorage.removeItem('token');
          localStorage.removeItem('userEmail');
          navigate('/'); // Redirect to login immediately
        } else if (err.response && err.response.status === 404) {
          // If 404 (Not Found), it means no profile exists for this user
          setError('Student profile not found for this user. Please complete registration.');
          toast.info('Student profile not found. Please complete registration.');
          navigate('/student'); // Redirect to student registration immediately
        } else {
          // Catch all other network/server errors
          setError('Failed to load student profile.');
          toast.error('Failed to load student profile. Please try again later.');
          navigate('/'); // Fallback to login page on general errors
        }
      } finally {
        setLoading(false); // Stop loading state
      }
    };

    fetchStudentProfile();
  }, [navigate]); // Dependency array for useEffect

  // Handles user logout
  const handleLogout = () => {
    localStorage.removeItem('token');     // Remove token from local storage
    localStorage.removeItem('userEmail'); // Remove user email from local storage
    toast.info('Logged out successfully!'); // Show logout message
    navigate('/');                        // Redirect to login page
  };

  // Toggles the hamburger menu open/close state
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Handles navigation from the hamburger menu
  const handleMenuNavigation = (path) => {
    setIsMenuOpen(false); // Close menu on navigation
    navigate(path);
  };

  if (loading) {
    return (
      <div className="dashboard-container loading-container">
        <svg className="spinner" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p>Loading student profile...</p>
      </div>
    );
  }

  // If there's an error, display it and offer to go to login
  if (error) {
    return (
      <div className="dashboard-container error-container">
        <h2>Error: {error}</h2>
        <button onClick={() => navigate('/')} className="dashboard-button">Go to Login</button>
      </div>
    );
  }

  // If no student data is found after loading (should be handled by redirects, but as a fallback)
  if (!studentData) {
    return (
      <div className="dashboard-container">
        <h2>No student profile found for {userEmail}.</h2>
        <p>Please complete your student registration to view your dashboard.</p>
        <button onClick={() => navigate('/student')} className="dashboard-button">Complete Registration</button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Hamburger Menu Overlay (Click to close) */}
      {isMenuOpen && <div className="menu-overlay" onClick={toggleMenu}></div>}

      {/* Hamburger Side Menu */}
      <div className={`hamburger-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="menu-header">
          <h3>Menu</h3>
          <button className="close-menu-btn" onClick={toggleMenu}>&times;</button>
        </div>
        <ul className="menu-list">
          <li onClick={() => handleMenuNavigation('/dashboard')}>Dashboard</li>
          <li onClick={() => handleMenuNavigation('/classes')}>Classes</li>
          <li onClick={() => handleMenuNavigation('/schedule')}>Schedule</li>
          <li onClick={() => handleMenuNavigation('/setting')}>Setting</li>
          <li onClick={handleLogout}>Logout</li> {/* Logout also in hamburger */}
        </ul>
      </div>

      <div className="dashboard-header">
        {/* Hamburger Icon */}
        <div className="hamburger-icon" onClick={toggleMenu}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
        
        <h1>Dashboard</h1>
        <div className="header-icons">
          {/* Wrapper for the profile image to enable hover effect */}
          <div className="header-profile-wrapper">
            <img 
              src={studentData.studentPhoto ? `http://localhost:5000/uploads/${studentData.studentPhoto}` : "https://placehold.co/40x40/cccccc/000000?text=P"} 
              alt="Profile" 
              className="profile-icon header-profile-icon" // Added a class for header styling if needed
              onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/40x40/cccccc/000000?text=P"; }} // Fallback
            />
          </div>
          {/* Logout Button */}
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
      
      <div className="card student-information">
        <div className="card-header">
          <h2>Student Information</h2>
          <span className="status-badge active">Active</span> {/* Example status badge */}
        </div>
        <div className="student-details-grid">
          <div className="profile-section">
            {/* Display Student Photo using full backend URL */}
            <img 
              src={studentData.studentPhoto ? `http://localhost:5000/uploads/${studentData.studentPhoto}` : "https://placehold.co/120x120/a8a29e/ffffff?text=User"} 
              alt="Student" 
              className="student-photo" 
              onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/120x120/a8a29e/ffffff?text=User"; }} // Fallback for image loading error
            />
            <h3>{studentData.fullName}</h3>
            <p>College Roll No: {studentData.rollNo || 'N/A'}</p> {/* College Roll No field */}
            <p>University Roll No: {studentData.universityRollNo || 'N/A'}</p> {/* University Roll No field */}
          </div>
          
          <div className="basic-info-section">
            <h4>Basic Information</h4>
            <p><strong>Date of Birth:</strong> {studentData.dateOfBirth}</p>
            <p><strong>Gender:</strong> {studentData.gender.toUpperCase()}</p>
            <p><strong>Branch:</strong> {studentData.branch}</p>
          </div>
          
          <div className="signature-section">
            <h4>Signature</h4>
            {/* Display Signature using full backend URL */}
            <img 
              src={studentData.signature ? `http://localhost:5000/uploads/${studentData.signature}` : "https://placehold.co/150x50/a8a29e/ffffff?text=Signature"} 
              alt="Signature" 
              className="signature-image" 
              onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x50/a8a29e/ffffff?text=Signature"; }} // Fallback for image loading error
            />
          </div>
        </div>
      </div>

      <div className="card communication-information">
        <div className="card-header">
          <h2>Communication Information</h2>
        </div>
        <div className="communication-details-grid">
          <p><strong>Email:</strong> {studentData.email}</p>
          <p><strong>Phone:</strong> {studentData.phone}</p>
          <p><strong>Address:</strong> {studentData.address}</p>
          <p><strong>City:</strong> {studentData.city}</p>
          <p><strong>State:</strong> {studentData.state}</p>
          <p><strong>Pincode:</strong> {studentData.pincode}</p>
          <p><strong>Country:</strong> {studentData.country}</p>
        </div>
      </div>

      <div className="card education-information">
        <div className="card-header">
          <h2>Education Information</h2>
          <span className="status-badge normal">Normal</span> {/* Sample status based on image */}
        </div>
        <div className="education-details-grid">
          <p><strong>Program:</strong> {studentData.program}</p>
          <p><strong>Batch:</strong> {studentData.batch}</p>
          <p><strong>GPA:</strong> {studentData.gpa}</p>
          <p><strong>Enrollment Date:</strong> {studentData.enrollmentDate}</p>
        </div>
      </div>

      <div className="card fees-status">
        <div className="card-header">
          <h2>Fees Status</h2>
        </div>
        <p>Fees status information would go here.</p>
        {/* You can add another API call here to fetch actual fees data */}
      </div>
    </div>
  );
};

export default Dashboard;
