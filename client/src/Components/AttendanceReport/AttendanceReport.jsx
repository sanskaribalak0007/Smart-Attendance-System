import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../../api/axios'; // Import your Axios instance
import './AttendanceReport.css'; // Import the CSS for this component

const AttendanceReport = () => {
    const { courseId } = useParams(); // Get courseId from URL
    const navigate = useNavigate();
    const [courseName, setCourseName] = useState('');
    const [reportData, setReportData] = useState([]); // For report data
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    // Dummy data (replace with actual data fetched from your backend)
    const dummyCourseDetails = {
        '1': { name: 'Network Security & Cryptography' },
        '2': { name: 'Data Mining & Data Warehousing' },
        '3': { name: 'PROJECT-II' },
        '4': { name: 'Open Elective-IV (Introduction to Big Data)' },
        '5': { name: 'ELECTIVE-V (Adhoc & Wireless Sensor Networks)' },
        '6': { name: 'ELECTIVE-V (LAB) (Adhoc & Wireless Sensor Networks Lab)' },
        '7': { name: 'Deep Learning Lab' },
        '8': { name: 'Deep Learning' },
    };

    // Comprehensive dummy report data including dates
    // In a real application, this data would come from your backend and be filtered by date.
    const comprehensiveDummyReportData = [
        // Course 1 data
        { studentId: 'S001', studentName: 'Aman Kumar', rollNo: '2021CS001', courseId: '1', dates: { '2025-01-01': 'P', '2025-01-02': 'A', '2025-01-03': 'P', '2025-01-04': 'P', '2025-01-05': 'P', '2025-01-06': 'L' } },
        { studentId: 'S002', studentName: 'Bhavna Singh', rollNo: '2021CS002', courseId: '1', dates: { '2025-01-01': 'P', '2025-01-02': 'P', '2025-01-03': 'P', '2025-01-04': 'P', '2025-01-05': 'P', '2025-01-06': 'P' } },
        { studentId: 'S003', studentName: 'Chiranjeev Das', rollNo: '2021CS003', courseId: '1', dates: { '2025-01-01': 'P', '2025-01-02': 'A', '2025-01-03': 'A', '2025-01-04': 'P', '2025-01-05': 'A', '2025-01-06': 'P' } },
        { studentId: 'S004', studentName: 'Diksha Gupta', rollNo: '2021CS004', courseId: '1', dates: { '2025-01-01': 'P', '2025-01-02': 'P', '2025-01-03': 'P', '2025-01-04': 'P', '2025-01-05': 'P', '2025-01-06': 'P' } },
        // Course 2 data (example, can expand)
        { studentId: 'S005', studentName: 'Ishan Sharma', rollNo: '2021CS005', courseId: '2', dates: { '2025-01-01': 'P', '2025-01-02': 'P', '2025-01-03': 'A', '2025-01-04': 'P', '2025-01-05': 'P' } },
    ];

    // Utility function: Count classes within a date range
    const calculateAttendance = (studentDates, start, end) => {
        let totalClasses = 0;
        let classesPresent = 0;
        const startDateObj = new Date(start);
        const endDateObj = new Date(end);

        for (const dateStr in studentDates) {
            const classDateObj = new Date(dateStr);
            // Check if class date is within the selected range (inclusive)
            if (classDateObj >= startDateObj && classDateObj <= endDateObj) {
                totalClasses++;
                if (studentDates[dateStr] === 'P') { // 'P' for Present
                    classesPresent++;
                }
            }
        }
        const percentage = totalClasses > 0 ? ((classesPresent / totalClasses) * 100).toFixed(2) : '0.00';
        return { totalClasses, classesPresent, percentage };
    };

    const fetchReportData = async () => {
        setLoading(true);
        setError(null);
        const token = localStorage.getItem('token');
        if (!token) {
            toast.error('You need to be logged in to view reports.');
            setLoading(false);
            navigate('/');
            return;
        }

        if (!startDate || !endDate) {
            setError('Please select both start and end dates.');
            setLoading(false);
            return;
        }
        if (new Date(startDate) > new Date(endDate)) {
            setError('Start date cannot be after end date.');
            setLoading(false);
            return;
        }

        try {
            const courseDetails = dummyCourseDetails[courseId];
            if (courseDetails) {
                setCourseName(courseDetails.name);
            } else {
                setError('Course details not found for this report.');
                toast.error('Course details not found for this report ID.');
                setLoading(false);
                return;
            }

            // Filter and calculate attendance for dummy data within the date range
            const filteredData = comprehensiveDummyReportData
                .filter(data => data.courseId === courseId)
                .map(student => {
                    const { totalClasses, classesPresent, percentage } = calculateAttendance(student.dates, startDate, endDate);
                    return {
                        studentId: student.studentId,
                        studentName: student.studentName,
                        rollNo: student.rollNo,
                        totalClasses,
                        classesPresent,
                        percentage: `${percentage}%`
                    };
                });
            
            setReportData(filteredData);
            toast.success(`Attendance report for ${courseDetails.name} from ${startDate} to ${endDate} loaded.`);

            /*
            // Here you would fetch data from your backend:
            const response = await API.get(`/attendance/report/${courseId}`, {
                baseURL: 'http://localhost:5000/api',
                headers: { 'Authorization': `Bearer ${token}` },
                params: { // Send date range as query parameters
                    startDate,
                    endDate
                }
            });
            setReportData(response.data.report);
            toast.success(`Attendance report for ${courseDetails.name} from ${startDate} to ${endDate} loaded.`);
            */

        } catch (err) {
            console.error('Error fetching report data:', err);
            setError('Failed to load attendance report.');
            toast.error('Failed to load attendance report. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    // Set default dates on initial component load
    useEffect(() => {
        const today = new Date().toISOString().split('T')[0];
        setEndDate(today);
        // Default to a month ago, or you can set any preferred default period
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
        setStartDate(oneMonthAgo.toISOString().split('T')[0]);
    }, []);

    // Fetch data initially and whenever dates change
    useEffect(() => {
        // Only fetch data if startDate and endDate are set (after initial render)
        if (startDate && endDate) {
            fetchReportData();
        }
    }, [courseId, navigate, startDate, endDate]); // Add startDate and endDate as dependencies

    const handleExportToCsv = () => {
        if (reportData.length === 0) {
            toast.warn('No data to export.');
            return;
        }

        const headers = ['Roll No.', 'Student Name', 'Total Classes', 'Classes Present', 'Attendance Percentage'];
        const rows = reportData.map(row => [
            row.rollNo,
            row.studentName,
            row.totalClasses,
            row.classesPresent,
            row.percentage
        ]);

        let csvContent = headers.join(',') + '\n' + rows.map(e => e.join(',')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `${courseName}_Attendance_Report_${startDate}_to_${endDate}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            toast.success('Report exported to CSV!');
        } else {
            toast.error('Your browser does not support direct file downloads.');
        }
    };

    if (loading) {
        return (
            <div className="report-container loading-container">
                <svg className="spinner" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p>Loading attendance report...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="report-container error-container">
                <h2>Error: {error}</h2>
                <button onClick={() => navigate('/classes')} className="report-button">Go Back to Classes</button>
            </div>
        );
    }

    return (
        <div className="attendance-report-page-wrapper">
            <div className="report-header">
                <h1>Attendance Report: {courseName}</h1>
                <div className="date-selection-container">
                    <div className="date-input-group">
                        <label htmlFor="startDate">From:</label>
                        <input
                            type="date"
                            id="startDate"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="date-input"
                        />
                    </div>
                    <div className="date-input-group">
                        <label htmlFor="endDate">To:</label>
                        <input
                            type="date"
                            id="endDate"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="date-input"
                        />
                    </div>
                    <button className="view-report-btn" onClick={fetchReportData}>
                        View Report
                    </button>
                </div>
                <div className="header-actions">
                    <button className="export-csv-btn" onClick={handleExportToCsv}>
                        Export to CSV
                    </button>
                </div>
            </div>

            <div className="report-table-container">
                <table className="report-table">
                    <thead>
                        <tr>
                            <th>Roll No.</th>
                            <th>Student Name</th>
                            <th>Total Classes</th>
                            <th>Classes Present</th>
                            <th>Attendance Percentage</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reportData.length > 0 ? (
                            reportData.map(data => (
                                <tr key={data.studentId}>
                                    <td>{data.rollNo}</td>
                                    <td>{data.studentName}</td>
                                    <td>{data.totalClasses}</td>
                                    <td>{data.classesPresent}</td>
                                    <td className={parseFloat(data.percentage) < 75 ? 'percentage-low' : 'percentage-high'}>
                                        {data.percentage}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="no-data-row">No attendance data found for the selected period.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="report-actions">
                <button className="back-to-classes-btn" onClick={() => navigate('/classes')}>
                    Back to Classes
                </button>
            </div>
        </div>
    );
};

export default AttendanceReport;
