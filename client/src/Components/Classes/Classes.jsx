import React, { useState, useEffect } from 'react';
import './Classes.css'; 
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; 
import API from '../../api/axios'; 

const Classes = () => {
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    
    const dummyCourses = [
        {
            id: '1',
            name: 'Network Security & Cryptography',
            code: 'BTCS701-18',
            teacher: 'Prof. Ramandeep Kaur',
            room: 'A-201',
        },
        {
            id: '2',
            name: 'Data Mining & Data Warehousing',
            code: 'BTCS702-18',
            teacher: 'Prof. Ankita Puri',
            room: 'B-305',
        },
        {
            id: '3',
            name: 'PROJECT-II',
            code: 'BTCS703-18',
            teacher: 'Prof. Amanjot kaur',
            room: 'Lab-1',
        },
        {
            id: '4',
            name: 'Open Elective-IV (Introduction to Big Data)',
            code: 'BTEC-9084-18',
            teacher: 'Prof. Amritapreet Kaur',
            room: 'C-102',
        },
        {
            id: '5',
            name: 'ELECTIVE-V (Adhoc & Wireless Sensor Networks)',
            code: 'BTCS716-18',
            teacher: 'Dr. Mandeep Kaur',
            room: 'R-316',
        },
        {
            id: '6',
            name: 'ELECTIVE-V (LAB) (Adhoc & Wireless Sensor Networks Lab)',
            code: 'BTCS717-18',
            teacher: 'Dr. Mandeep Kaur',
            room: 'Lab-2',
        },
        {
            id: '7',
            name: 'Deep Learning Lab',
            code: 'BTCS705-18',
            teacher: 'Prof. Amanjot kaur',
            room: 'Lab-3',
        },
        {
            id: '8',
            name: 'Deep Learning',
            code: 'BTCS 704-18',
            teacher: 'Prof. Amanjot kaur',
            room: 'A-203',
        }
    ];

    useEffect(() => {
        
        const fetchCourses = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                toast.error('You need to be logged in to view your classes.');
                setLoading(false);
                navigate('/');
                return;
            }

            
            setTimeout(() => {
                setCourses(dummyCourses);
                setLoading(false);
                toast.success('Classes loaded successfully!');
            }, 1000);

          
        };

        fetchCourses();
    }, [navigate]);

    const handleMarkAttendance = (courseId, courseName) => {
        toast.info(`Marking attendance for ${courseName}. Redirecting...`);
        navigate(`/student-attendance-mark/${courseId}`); 
    };

    const handleDownloadReport = (courseId, courseName) => {
       
        toast.info(`Redirecting to download report page for ${courseName}.`);
        navigate(`/attendance-report/${courseId}`); 
    };

    if (loading) {
        return (
            <div className="classes-container loading-container">
                <svg className="spinner" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p>Loading classes...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="classes-container error-container">
                <h2>Error: {error}</h2>
                <button onClick={() => navigate('/dashboard')} className="classes-button">Go to Dashboard</button>
            </div>
        );
    }

    return (
        <div className="classes-page-wrapper">
            <div className="classes-header">
                <h1>My Classes</h1>
                <div className="header-actions">
                   
                </div>
            </div>

            <div className="classes-grid">
                {courses.map(course => (
                    <div key={course.id} className="course-card">
                        <div className="card-header">
                            <h3 className="course-name">{course.name}</h3>
                            <span className="course-code">{course.code}</span>
                        </div>
                        <div className="card-body">
                            <div className="course-details">
                                <div className="detail-item">
                                    <span className="detail-label">Teacher:</span>
                                    <span className="detail-value">{course.teacher || 'N/A'}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Room:</span>
                                    <span className="detail-value">{course.room || 'N/A'}</span>
                                </div>
                                
                            </div>
                            <div className="card-actions">
                               
                                <button 
                                    className="action-button primary-btn" 
                                    onClick={() => handleMarkAttendance(course.id, course.name)}
                                >
                                    Mark Attendance
                                </button>
                                
                                <button 
                                    className="action-button secondary-btn" 
                                    onClick={() => handleDownloadReport(course.id, course.name)}
                                >
                                    Download Report
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {courses.length === 0 && !loading && !error && (
                <div className="no-classes-message">
                    <p>No classes found. Please check back later or contact administration.</p>
                </div>
            )}
        </div>
    );
};

export default Classes;
