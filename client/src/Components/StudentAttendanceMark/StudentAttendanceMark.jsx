import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { Html5QrcodeScanner } from 'html5-qrcode';
import './StudentAttendanceMark.css'; 
import API from '../../api/axios'; 

const QR_CODE_SCANNER_ID = "qr-code-scanner"; 

const StudentAttendanceMark = () => {
    const { courseId } = useParams(); 
    const navigate = useNavigate();
    const [courseName, setCourseName] = useState(''); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [scanResult, setScanResult] = useState(null); 
    const [scannedStudentInfo, setScannedStudentInfo] = useState(null); 
    const scannerRef = useRef(null); 

   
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

    useEffect(() => {
        const fetchCourseDetails = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                toast.error('You need to be logged in to mark attendance.');
                setLoading(false);
                navigate('/');
                return;
            }

            
            const details = dummyCourseDetails[courseId];
            if (details) {
                setCourseName(details.name);
            } else {
                setError('Course details not found.');
                toast.error('Course details not found for this ID.');
                setLoading(false);
                return;
            }
            setLoading(false);
        };

        fetchCourseDetails();
    }, [courseId, navigate]);

    useEffect(() => {
        
        if (!loading && !error) {
            scannerRef.current = new Html5QrcodeScanner(
                QR_CODE_SCANNER_ID,
                {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                    disableFlip: false, 
                },
                 false
            );

            
            const onScanSuccess = async (decodedText, decodedResult) => {
                scannerRef.current.clear(); 
                setScanResult(decodedText);
                toast.success(`QR Code Scanned: ${decodedText}`);

                
                const studentId = decodedText; 

                try {
                    const token = localStorage.getItem('token');
                    if (!token) {
                        toast.error('Authentication required to mark attendance.');
                        navigate('/');
                        return;
                    }

                    
                    const response = await API.post('/attendance/mark-qr', {
                        courseId: courseId,
                        studentId: studentId,
                        date: new Date().toISOString().split('T')[0], 
                        status: 'Present' 
                    }, {
                        baseURL: 'http://localhost:5000/api', 
                        headers: { 'Authorization': `Bearer ${token}` }
                    });

                    if (response.data && response.data.success) {
                        setScannedStudentInfo({ studentId: studentId, name: response.data.studentName || 'Unknown Student', status: 'Present' });
                        toast.success(`Attendance marked for ${response.data.studentName || studentId}! 🎉`);
                    } else {
                        toast.error(response.data.message || `Failed to mark attendance for ${studentId}.`);
                        setScannedStudentInfo(null);
                    }
                } catch (apiError) {
                    console.error('Error marking attendance via QR:', apiError);
                    toast.error(apiError.response?.data?.message || `Failed to mark attendance for ${studentId}. Server error.`);
                    setScannedStudentInfo(null);
                } finally {
                    
                    setTimeout(() => {
                        scannerRef.current.render(onScanSuccess, onScanError);
                    }, 2000); 
                }
            };

            
            const onScanError = (errorMessage) => {
                
                console.warn(`QR Scan Error: ${errorMessage}`);
                
            };

            scannerRef.current.render(onScanSuccess, onScanError);
        }

        
        return () => {
            if (scannerRef.current) {
                scannerRef.current.clear().catch(error => {
                    console.error("Failed to clear html5QrcodeScanner", error);
                });
            }
        };
    }, [loading, error, courseId, navigate]); 

    if (loading) {
        return (
            <div className="attendance-container loading-container">
                <svg className="spinner" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p>Loading attendance data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="attendance-container error-container">
                <h2>Error: {error}</h2>
                <button onClick={() => navigate('/classes')} className="attendance-button">Go Back to Classes</button>
            </div>
        );
    }

    return (
        <div className="attendance-page-wrapper">
            <div className="attendance-header">
                <h1>Mark Attendance for: {courseName}</h1>
                <p className="attendance-date">Date: {new Date().toLocaleDateString()}</p>
            </div>

            <div className="qr-scanner-section">
                <div id={QR_CODE_SCANNER_ID} style={{ width: '100%', maxWidth: '500px' }}></div>
                {scanResult && (
                    <div className="scan-result-display">
                        <p>Last Scanned QR: <strong>{scanResult}</strong></p>
                        {scannedStudentInfo && (
                            <p>Student: <strong>{scannedStudentInfo.name}</strong> (ID: {scannedStudentInfo.studentId}) - Status: <span className="scanned-status">{scannedStudentInfo.status}</span></p>
                        )}
                    </div>
                )}
            </div>
            
            <div className="attendance-actions">
                <button className="back-to-classes-btn" onClick={() => navigate('/classes')}>
                    Back to Classes
                </button>
            </div>
        </div>
    );
};

export default StudentAttendanceMark;
