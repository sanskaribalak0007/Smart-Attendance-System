import React, { useState, useEffect } from 'react';
import './Schedule.css'; // Import the CSS for this component
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; // For notifications
import API from '../../api/axios'; // Your Axios instance

const Schedule = () => {
    const navigate = useNavigate();
    const [scheduleData, setScheduleData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Dummy data for demonstration based on your image
    const dummySchedule = [
        {
            time: '09:00',
            monday: null,
            tuesday: null,
            wednesday: { subject: 'ELECTIVE-V(Adhoc & Wireless Sensor Networks)', code: 'BTCS716-18', teacher: 'Mandeep Kaur', room: 'R-316' },
            thursday: null,
            friday: { subject: 'Data Mining and data warehousing', code: 'BTCS702-18', teacher: 'Ankita Puri', room: 'R-316' }
        },
        {
            time: '09:50',
            monday: null,
            tuesday: null,
            wednesday: null,
            thursday: null,
            friday: { subject: 'ELECTIVE-V(Adhoc & Wireless Sensor Networks)', code: 'BTCS716-18', teacher: 'Mandeep Kaur', room: 'R-316' }
        },
        {
            time: '10:40',
            monday: null,
            tuesday: null,
            wednesday: null,
            thursday: null,
            friday: null
        },
        {
            time: '11:30',
            monday: null,
            tuesday: { subject: 'Data Mining and data warehousing', code: 'BTCS702-18', teacher: 'Ankita Puri', room: 'R-316' },
            wednesday: null,
            thursday: null,
            friday: null
        },
        {
            time: '12:20',
            monday: null,
            tuesday: null,
            wednesday: null,
            thursday: null,
            friday: null
        },
        {
            time: '13:10',
            monday: { subject: 'ELECTIVE-V(Adhoc & Wireless Sensor Networks)', code: 'BTCS716-18', teacher: 'Mandeep Kaur', room: 'R-316' },
            tuesday: null,
            wednesday: null,
            thursday: { subject: 'Data Mining and data warehousing', code: 'BTCS702-18', teacher: 'Ankita Puri', room: 'R-316' },
            friday: null
        },
        {
            time: '14:00',
            monday: null,
            tuesday: null,
            wednesday: null,
            thursday: null,
            friday: { subject: 'PROJECT-II', code: 'BTCS 703-18', teacher: 'Sandeep Kaur Dhanda', room: 'R-233' }
        },
        {
            time: '14:50',
            monday: null,
            tuesday: null,
            wednesday: null,
            thursday: null,
            friday: { subject: 'PROJECT-II', code: 'BTCS 703-18', teacher: 'Sandeep Kaur Dhanda', room: 'R-233' }
        },
        {
            time: '15:40',
            monday: null,
            tuesday: null,
            wednesday: null,
            thursday: null,
            friday: null
        }
    ];

    useEffect(() => {
        // In a real app, you'd fetch from your API here
        const fetchSchedule = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                toast.error('You need to be logged in to view your schedule.');
                setLoading(false);
                navigate('/');
                return;
            }

            // Simulate API call
            setTimeout(() => {
                setScheduleData(dummySchedule);
                setLoading(false);
                toast.success('Schedule loaded successfully!');
            }, 1000);

            // Example of how you would fetch from your backend:
            /*
            try {
                const response = await API.get('/api/schedule', { // Adjust your API endpoint
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                setScheduleData(response.data.schedule); // Assuming your API returns { schedule: [...] }
                toast.success('Schedule loaded successfully!');
            } catch (err) {
                console.error('Error fetching schedule:', err);
                setError('Failed to load schedule.');
                toast.error('Failed to load schedule. Please try again later.');
                if (err.response && err.response.status === 401) {
                    localStorage.removeItem('token');
                    localStorage.removeItem('userEmail');
                    navigate('/');
                }
            } finally {
                setLoading(false);
            }
            */
        };

        fetchSchedule();
    }, [navigate]);

    if (loading) {
        return (
            <div className="schedule-container loading-container">
                <svg className="spinner" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p>Loading schedule...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="schedule-container error-container">
                <h2>Error: {error}</h2>
                <button onClick={() => navigate('/dashboard')} className="schedule-button">Go to Dashboard</button>
            </div>
        );
    }

    const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']; // Days of the week

    return (
        <div className="schedule-page-wrapper">
            <div className="schedule-header">
                <h1>My Weekly Schedule</h1>
                <div className="header-actions">
                    {/* Add any global actions like "Print Schedule" button here */}
                    {/* <button className="print-schedule-btn">Print Schedule</button> */}
                </div>
            </div>

            <div className="schedule-table-container">
                <table className="schedule-table">
                    <thead>
                        <tr>
                            <th>Time</th>
                            {days.map(day => (
                                <th key={day}>{day}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {scheduleData.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                <td className="time-cell">{row.time}</td>
                                {days.map(day => (
                                    <td key={day} className={`class-cell ${row[day.toLowerCase()] ? 'has-class' : 'no-class'}`}>
                                        {row[day.toLowerCase()] ? (
                                            <div className="class-details">
                                                <span className="subject-name">{row[day.toLowerCase()].subject}</span>
                                                <span className="subject-code">{row[day.toLowerCase()].code}</span>
                                                <span className="teacher-name">{row[day.toLowerCase()].teacher}</span>
                                                <span className="room-name">{row[day.toLowerCase()].room}</span>
                                            </div>
                                        ) : (
                                            <span className="no-class-text">No class</span>
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {scheduleData.length === 0 && !loading && !error && (
                <div className="no-schedule-message">
                    <p>No schedule found for this week. Please check back later or contact administration.</p>
                </div>
            )}
        </div>
    );
};

export default Schedule;
