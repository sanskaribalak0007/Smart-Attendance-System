import React, { useState, useEffect } from 'react';
import './StudentRegistration.css'; // Your CSS file path
import API from '../../api/axios.js'; // Import your Axios instance
import { ToastContainer, toast } from 'react-toastify'; // Import Toastify
import 'react-toastify/dist/ReactToastify.css'; // Import Toastify CSS
import { useNavigate } from 'react-router-dom'; // Import useNavigate hook

const StudentRegistrationForm = () => {
  const navigate = useNavigate(); // Hook for navigation
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: '',
    branch: '',
    studentPhoto: null, // Stores the file object
    signature: null,    // Stores the file object
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
    program: '',
    batch: '',
    gpa: '',
    enrollmentDate: '',
    notes: '',
    rollNo: '',
    universityRollNo: ''
  });

  const [previews, setPreviews] = useState({
    studentPhoto: null,
    signature: null
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [activeSection, setActiveSection] = useState('basic');
  const [progress, setProgress] = useState(0);
  const [serverMessage, setServerMessage] = useState(''); // To display messages from server

  // New states for checking registration status
  const [isCheckingRegistration, setIsCheckingRegistration] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // New: For user login status

  const branches = ['Computer Science', 'Electrical', 'Mechanical', 'Civil', 'Electronics', 'Information Technology'];
  const programs = ['Bachelor', 'Master', 'PhD', 'Diploma', 'Certificate'];
    
  // useEffect to check registration status and login status
  useEffect(() => {
    const checkUserStatus = async () => {
      const token = localStorage.getItem('token'); // Get token
      const userEmail = localStorage.getItem('userEmail'); 

      if (!token) { // If no token, redirect to login
        setIsLoggedIn(false);
        setIsCheckingRegistration(false); // Check finished
        toast.error("You need to be logged in to access this page.");
        setTimeout(() => {
          navigate('/'); // Redirect to login page
        }, 1500);
        return; // Stop further checks
      } else {
        setIsLoggedIn(true); // Token exists, user is logged in
      }

      // If user is logged in but email is not available, it's also an issue
      if (!userEmail) {
        setIsCheckingRegistration(false);
        toast.error("Logged-in user email not available. Please log in again.");
        setTimeout(() => {
          navigate('/'); // Redirect to login page
        }, 1500);
        return;
      }

      try {
        // Call backend to check if the student is registered with this email
        const response = await API.get(`/students/check-registration?email=${userEmail}`, {
            baseURL: 'http://localhost:5000/api', 
            // If your API requires authentication for check-registration, uncomment below:
            // headers: {
            //     'Authorization': `Bearer ${token}`
            // }
        });

        if (response.data && response.data.registered) {
          setIsRegistered(true);
          toast.info("You are already registered! Redirecting you to the dashboard.");
          setTimeout(() => {
            navigate('/dashboard'); // Change to your dashboard route
          }, 2000); 
        } else {
          setIsRegistered(false);
        }
      } catch (err) {
        console.error("Error checking registration status:", err);
        // Handle 401 Unauthorized specifically for expired token
        if (err.response && err.response.status === 401) {
            toast.error("Your session has expired. Please log in again.");
            localStorage.removeItem('token');
            localStorage.removeItem('userEmail');
            setTimeout(() => navigate('/'), 1500);
        } else {
            toast.error("Problem checking registration status.");
        }
        setIsRegistered(false); // Allow form filling even on error
      } finally {
        setIsCheckingRegistration(false);
      }
    };

    checkUserStatus();
  }, [navigate]); // Add navigate as a dependency

  // handleChange function: Updates input field values and creates file previews
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
        
    if (type === 'file') {
      const file = files[0];
      setFormData(prev => ({ ...prev, [name]: file })); // Store file object in state

      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviews(prev => ({ ...prev, [name]: reader.result })); // Set preview URL
        };
        reader.readAsDataURL(file); // Read the file as a Data URL
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value })); // Update values for other input fields
    }

    // Clear error message if user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // validate function: Checks the validity of form data
  const validate = () => {
    const newErrors = {};
        
    if (!formData.fullName) newErrors.fullName = 'Full Name is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of Birth is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.branch) newErrors.branch = 'Branch is required';
    if (!formData.studentPhoto) newErrors.studentPhoto = 'Student photo is required';
    if (!formData.signature) newErrors.signature = 'Signature is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email address';
    if (!formData.phone) newErrors.phone = 'Phone Number is required';
    else if (!/^[0-9]{10}$/.test(formData.phone)) newErrors.phone = 'Please enter a valid 10-digit phone number';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.country) newErrors.country = 'Country is required';
    if (!formData.pincode) newErrors.pincode = 'Pincode is required';
    else if (!/^[0-9]{6}$/.test(formData.pincode)) newErrors.pincode = 'Please enter a valid 6-digit pincode';
    if (!formData.program) newErrors.program = 'Program is required';
    if (!formData.batch) newErrors.batch = 'Batch is required';
    if (!formData.gpa) newErrors.gpa = 'GPA is required';
    else if (isNaN(formData.gpa) || formData.gpa < 0 || formData.gpa > 4) newErrors.gpa = 'Please enter a valid GPA (0-4)';
    if (!formData.enrollmentDate) newErrors.enrollmentDate = 'Enrollment Date is required';
    if (!formData.rollNo) newErrors.rollNo = 'College Roll No. is required'; // Validation for new rollNo field
    if (!formData.universityRollNo) newErrors.universityRollNo = 'University Roll No. is required'; // Validation for new universityRollNo field
        
    setErrors(newErrors); // Set new errors
    return Object.keys(newErrors).length === 0; // Return true if no errors
  };

  // handleSubmit function: Handles form submission and sends data to the backend
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    setServerMessage(''); // Clear previous server messages
    
    if (validate()) { // Validate form data
      setIsSubmitting(true); // Set submitting status to true
      try {
        // --- Prepare FormData for file uploads ---
        const formDataToSend = new FormData();
        for (const key in formData) {
            if (key === 'studentPhoto' || key === 'signature') {
                if (formData[key]) {
                    formDataToSend.append(key, formData[key]); // Append the actual file object
                }
            } else {
                formDataToSend.append(key, formData[key]); // Append other fields
            }
        }
        // ------------------------------------------

        const token = localStorage.getItem('token'); 
        if (!token) {
            toast.error("Authentication required for registration. Please log in again.");
            setIsSubmitting(false);
            setTimeout(() => navigate('/'), 1500);
            return;
        }

        // Post data to Node.js backend endpoint using FormData
        const response = await API.post('/students/register', formDataToSend, { // Use formDataToSend
            baseURL: 'http://localhost:5000/api', // Set base URL for Student API
            headers: {
                // Do NOT set Content-Type here; browser will set it automatically for FormData
                'Authorization': `Bearer ${token}` // Include token for authentication
            },
        });

        if (response.data && response.data.message) { // If response is successful
            toast.success(response.data.message); // Show success message from server
            setSubmitSuccess(true); // Set success status
            setServerMessage(response.data.message); // Set message from server
            console.log("Form data successfully sent to backend:", response.data);
            // Reset form after successful submission
            setFormData({
                fullName: '', dateOfBirth: '', gender: '', branch: '', studentPhoto: null, signature: null,
                email: '', phone: '', address: '', city: '', state: '', country: '', pincode: '',
                program: '', batch: '', gpa: '', enrollmentDate: '', notes: '',
                rollNo: '',
                universityRollNo: ''
            });
            setPreviews({ studentPhoto: null, signature: null }); // Also reset previews

            // Save user email to localStorage upon successful registration
            localStorage.setItem('userEmail', formData.email);

        } else {
            setServerMessage('Registration failed'); // Default failure message
            toast.error('Registration failed');
            console.error('Backend error: Unexpected response structure', response.data);
        }

      } catch (err) { // Catch network or server errors
        console.error("Error submitting form:", err);
        if (err.response && err.response.data && err.response.data.message) {
            setServerMessage(err.response.data.message); // Show specific error message from backend
            toast.error(err.response.data.message);
        } else if (err.response && err.response.status === 401) {
            setServerMessage("Your session has expired. Please log in again.");
            toast.error("Your session has expired.");
            localStorage.removeItem('token');
            localStorage.removeItem('userEmail');
            setTimeout(() => navigate('/'), 1500);
        } else {
            setServerMessage('Network error or server unavailable. Please try again later.');
            toast.error('Network error or server unavailable.');
        }
      } finally {
        setIsSubmitting(false); // Reset submitting status to false
      }
    } else {
      toast.error("Please correct the highlighted errors and fill all required fields.");
    }
  };

  // handleSectionChange function: Changes the active form section
  const handleSectionChange = (section) => {
    setActiveSection(section);
  };

  // useEffect for progress calculation
  useEffect(() => {
    const allFields = ['fullName', 'dateOfBirth', 'gender', 'branch', 'studentPhoto', 'signature',
                       'email', 'phone', 'address', 'city', 'state', 'country', 'pincode',
                       'program', 'batch', 'gpa', 'enrollmentDate', 'rollNo', 'universityRollNo']; // Include new fields
    const filledFields = allFields.filter(key => formData[key] !== '' && formData[key] !== null && formData[key] !== undefined).length;
    const totalFields = allFields.length;
    const calculatedProgress = Math.round((filledFields / totalFields) * 100);
    setProgress(calculatedProgress);
  }, [formData]);

  // Render success page if submission is successful
  if (submitSuccess) {
    return (
      <div className="success-page-container">
        <div className="success-card">
          <svg className="success-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
          <h1 className="success-title">Registration Successful!</h1>
          <p className="success-message">{serverMessage || 'Thank you for registering.'} We have sent a confirmation email to <span className="success-email">{formData.email}</span>.</p>
          <div className="preview-group">
            {previews.studentPhoto && (
              <div className="preview-item">
                <div className="preview-label">Your Photo</div>
                <img src={previews.studentPhoto} alt="Student passport photo" className="photo-preview" />
              </div>
            )}
            {previews.signature && (
              <div className="preview-item">
                <div className="preview-label">Your Signature</div>
                <img src={previews.signature} alt="Student signature" className="signature-preview" />
              </div>
            )}
          </div>
          <button 
            onClick={() => navigate('/dashboard')} // Redirect to dashboard after success
            className="success-button"
          >
            View Your Profile 
          </button>
        </div>
      </div>
    );
  }

  // If checking registration status or login status, show loading message
  if (isCheckingRegistration) {
    return (
      <div className="page-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', flexDirection: 'column' }}>
        <svg className="spinner" style={{ width: '50px', height: '50px', color: '#4f46e5' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p style={{ marginTop: '1rem', fontSize: '1.2rem', color: '#374151' }}>Checking registration status...</p>
      </div>
    );
  }

  // If user is not logged in, show a message and redirect (primarily a fallback)
  if (!isLoggedIn) {
      return (
          <div className="page-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', flexDirection: 'column', textAlign: 'center' }}>
              <p style={{ fontSize: '1.5rem', color: '#ef4444', marginBottom: '1rem' }}>You are not logged in.</p>
              <p style={{ fontSize: '1.1rem', color: '#4b5563' }}>Please log in to access the registration form.</p>
              <button onClick={() => navigate('/')} className="success-button" style={{ marginTop: '2rem' }}>
                  Go to Login Page
              </button>
          </div>
      );
  }

  // Render the main form
  return (
    <div className="page-container">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
      <div className="form-container">
        <div className="form-header">
          <h1 className="form-title">Student Registration</h1>
          <p className="form-subtitle">Please fill out all required fields accurately</p>
        </div>
        
        <div className="progress-bar-wrapper">
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="progress-text">{progress}% Complete</div>
        </div>
        
        <form onSubmit={handleSubmit} className="form-body">
          {serverMessage && ( // Show server message if any
              <div className="server-message error-text" style={{ marginBottom: '1rem', textAlign: 'center' }}>
                  {serverMessage}
              </div>
          )}
          <Section 
            id="basic" 
            title="Basic Information" 
            active={activeSection === 'basic'}
            onClick={() => handleSectionChange('basic')}
          >
            <div className="form-grid">
              <div>
                <Label htmlFor="fullName">Full Name <span className="required-star">*</span></Label>
                <Input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} error={errors.fullName} />
              </div>
              
              <div>
                <Label htmlFor="dateOfBirth">Date of Birth <span className="required-star">*</span></Label>
                <Input id="dateOfBirth" type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} error={errors.dateOfBirth} />
              </div>
              
              <div className="full-width">
                <Label>Gender <span className="required-star">*</span></Label>
                <div className="radio-group">
                  <RadioInput id="male" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange} label="Male" />
                  <RadioInput id="female" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange} label="Female" />
                  <RadioInput id="other" name="gender" value="other" checked={formData.gender === 'other'} onChange={handleChange} label="Other" />
                </div>
                {errors.gender && <ErrorText>{errors.gender}</ErrorText>}
              </div>
              
              <div className="full-width">
                <Label htmlFor="branch">Branch <span className="required-star">*</span></Label>
                <SelectInput id="branch" name="branch" value={formData.branch} onChange={handleChange} options={branches} error={errors.branch} />
              </div>

              <div className="full-width">
                <Label htmlFor="studentPhoto">Passport Size Photo (Max 2MB) <span className="required-star">*</span></Label>
                <FileInputWithPreview id="studentPhoto" name="studentPhoto" onChange={handleChange} accept="image/*" preview={previews.studentPhoto} error={errors.studentPhoto} instructions="Upload a passport size photo (2x2 inches, white background)" previewClass="photo-preview-container" />
              </div>
              
              <div className="full-width">
                <Label htmlFor="signature">Upload Signature (Max 500KB) <span className="required-star">*</span></Label>
                <FileInputWithPreview id="signature" name="signature" onChange={handleChange} accept="image/*" preview={previews.signature} error={errors.signature} instructions="Upload your signature in black ink on white background" previewClass="signature-preview-container" />
              </div>
            </div>
          </Section>
          
          <Section 
            id="communication" 
            title="Communication Information" 
            active={activeSection === 'communication'}
            onClick={() => handleSectionChange('communication')}
          >
            <div className="form-grid">
              <div>
                <Label htmlFor="email">Email Address <span className="required-star">*</span></Label>
                <Input id="email" type="email" name="email" value={formData.email} onChange={handleChange} error={errors.email} />
              </div>
              
              <div>
                <Label htmlFor="phone">Phone Number <span className="required-star">*</span></Label>
                <Input id="phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} error={errors.phone} />
              </div>
              
              <div className="full-width">
                <Label htmlFor="address">Address <span className="required-star">*</span></Label>
                <Input id="address" name="address" value={formData.address} onChange={handleChange} error={errors.address} />
              </div>
              
              <div>
                <Label htmlFor="city">City <span className="required-star">*</span></Label>
                <Input id="city" name="city" value={formData.city} onChange={handleChange} error={errors.city} />
              </div>
              
              <div>
                <Label htmlFor="state">State <span className="required-star">*</span></Label>
                <Input id="state" name="state" value={formData.state} onChange={handleChange} error={errors.state} />
              </div>
              
              <div>
                <Label htmlFor="country">Country <span className="required-star">*</span></Label>
                <Input id="country" name="country" value={formData.country} onChange={handleChange} error={errors.country} />
              </div>
              
              <div>
                <Label htmlFor="pincode">Pincode <span className="required-star">*</span></Label>
                <Input id="pincode" name="pincode" value={formData.pincode} onChange={handleChange} error={errors.pincode} />
              </div>
            </div>
          </Section>
          
          <Section 
            id="education" 
            title="Education Information" 
            active={activeSection === 'education'}
            onClick={() => handleSectionChange('education')}
          >
            <div className="form-grid">
              <div>
                <Label htmlFor="program">Program <span className="required-star">*</span></Label>
                <SelectInput id="program" name="program" value={formData.program} onChange={handleChange} options={programs.map(p => ({ value: p, label: p }))} error={errors.program} />
              </div>
              
              <div>
                <Label htmlFor="batch">Batch <span className="required-star">*</span></Label>
                <Input id="batch" type="number" name="batch" value={formData.batch} onChange={handleChange} min="2000" max="2030" error={errors.batch} />
              </div>
              
              <div>
                <Label htmlFor="gpa">GPA (0-4 scale) <span className="required-star">*</span></Label>
                <Input id="gpa" type="number" name="gpa" value={formData.gpa} onChange={handleChange} step="0.01" min="0" max="4" error={errors.gpa} />
              </div>
              
              <div>
                <Label htmlFor="enrollmentDate">Enrollment Date <span className="required-star">*</span></Label>
                <Input id="enrollmentDate" type="date" name="enrollmentDate" value={formData.enrollmentDate} onChange={handleChange} error={errors.enrollmentDate} />
              </div>

              {/* New Roll Number Fields */}
              <div>
                <Label htmlFor="rollNo">College Roll No. <span className="required-star">*</span></Label>
                <Input id="rollNo" name="rollNo" value={formData.rollNo} onChange={handleChange} error={errors.rollNo} />
              </div>
              
              <div>
                <Label htmlFor="universityRollNo">University Roll No. <span className="required-star">*</span></Label>
                <Input id="universityRollNo" name="universityRollNo" value={formData.universityRollNo} onChange={handleChange} error={errors.universityRollNo} />
              </div>
              {/* End New Roll Number Fields */}
            </div>
          </Section>
          
          <Section 
            id="notes" 
            title="Additional Notes" 
            active={activeSection === 'notes'}
            onClick={() => handleSectionChange('notes')}
          >
            <div className="form-grid">
              <div className="full-width">
                <Label htmlFor="notes">Special Requirements or Notes</Label>
                <textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} className="textarea-field" rows="4"></textarea>
              </div>
            </div>
          </Section>
          
          <div className="form-actions">
            <div className="terms-checkbox">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">I agree to the terms and conditions</label>
            </div>
            
            <button type="submit" disabled={isSubmitting} className="submit-button">
              {isSubmitting ? (
                <>
                  <svg className="spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : 'Submit Registration'}
            </button>
          </div>
        </form>
        
        <footer className="form-footer">
          © 2023 Student Registration System. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

// Reusable components (No changes needed here unless you want to refactor)
const Section = ({ id, title, children, active, onClick }) => (
  <div className={`form-section ${!active ? 'collapsed' : ''}`}>
    <div id={`${id}-header`} className="form-section-header" onClick={onClick}>
      <h2 className="section-title">{title}</h2>
      <svg className={`toggle-icon ${active ? 'rotated' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
      </svg>
    </div>
    <div id={`${id}-content`} className={`section-content ${active ? 'visible' : 'hidden'}`}>
      {children}
    </div>
  </div>
);

const Label = ({ htmlFor, children }) => (
  <label htmlFor={htmlFor} className="label-text">
    {children}
  </label>
);

const Input = ({ id, name, type = 'text', value, onChange, error, ...props }) => (
  <div>
    <input
      id={id}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      className={`input-field ${error ? 'error-input' : ''}`}
      {...props}
    />
    {error && <ErrorText>{error}</ErrorText>}
  </div>
);

const SelectInput = ({ id, name, value, onChange, options, error }) => (
  <div>
    <select
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      className={`select-field ${error ? 'error-input' : ''}`}
    >
      <option value="">Select an option</option>
      {options.map((option, index) => (
        <option key={index} value={typeof option === 'object' ? option.value : option}>
          {typeof option === 'object' ? option.label : option}
        </option>
      ))}
    </select>
    {error && <ErrorText>{error}</ErrorText>}
  </div>
);

const RadioInput = ({ id, name, value, checked, onChange, label }) => (
  <div className="radio-item">
    <input
      type="radio"
      id={id}
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      className="radio-button"
    />
    <label htmlFor={id} className="radio-label">
      {label}
    </label>
  </div>
);

const FileInputWithPreview = ({ id, name, onChange, accept, preview, error, instructions, previewClass }) => (
  <div className="file-input-wrapper">
    <label htmlFor={id} className="file-input-label">
      Choose File
      <input id={id} name={name} type="file" onChange={onChange} accept={accept} className="file-input-hidden" />
    </label>
    {preview && (
      <div className={`preview-container ${previewClass}`}>
        <img src={preview} alt={`Preview of ${name}`} className="preview-image" />
      </div>
    )}
    {instructions && <p className="file-instructions">{instructions}</p>}
    {error && <ErrorText>{error}</ErrorText>}
  </div>
);

const ErrorText = ({ children }) => (
  <p className="error-text">{children}</p>
);

export default StudentRegistrationForm;
