// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // Component Imports (Adjust paths according to your project structure)
// import Login from "./Components/Login/Login";
// import Register from "./Components/Register/Register";
// import ForgotPassword from "./Components/ForgotPassword/ForgotPassword";
// import ResetPassword from "./Components/ResetPassword/ResetPassword";
// import StudentRegistrationForm from "./Components/Student/StudentRegistration"; // Confirmed path and component name
// import PrivateRoute from "./Components/route/PrivateRoute"; // Confirmed path
// import Dashboard from "./Components/DashBoard/Dashboard"; // Dashboard Component
// import Classes from "./Components/Classes/Classes"; // New: Import Classes Component

// // Dummy components for future use (if not already created)
// const Settings = () => <div><h1>Settings Page</h1><p>Under Construction</p></div>;
// const Schedule = () => <div><h1>Schedule Page</h1><p>Coming Soon</p></div>;

// function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Public Routes */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/" element={<Login />} /> {/* Default redirect to login */}
//         <Route path="/reset-password/:token" element={<ResetPassword />} />

//         {/* Private Routes */}
//         {/* User must be logged in to access these routes */}

//         {/* Student Registration Page */}
//         <Route
//           path="/student" // Consistent path for student registration form
//           element={
//             <PrivateRoute>
//               <StudentRegistrationForm />
//             </PrivateRoute>
//           }
//         />

//         {/* Dashboard Page */}
//         <Route
//           path="/dashboard"
//           element={
//             <PrivateRoute>
//               <Dashboard />
//             </PrivateRoute>
//           }
//         />

//         {/* Classes Page */}
//         <Route
//           path="/classes" // New route for the Classes component
//           element={
//             <PrivateRoute>
//               <Classes />
//             </PrivateRoute>
//           }
//         />

//         {/* Future Private Routes for Settings and Schedule (if needed) */}
//         <Route
//           path="/settings"
//           element={
//             <PrivateRoute>
//               <Settings />
//             </PrivateRoute>
//           }
//         />
//         <Route
//           path="/schedule"
//           element={
//             <PrivateRoute>
//               <Schedule />
//             </PrivateRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Component Imports (Adjust paths according to your project structure)
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import ForgotPassword from "./Components/ForgotPassword/ForgotPassword";
import ResetPassword from "./Components/ResetPassword/ResetPassword";
import StudentRegistrationForm from "./Components/Student/StudentRegistration"; // Confirmed path and component name
import PrivateRoute from "./Components/route/PrivateRoute"; // Confirmed path
import Dashboard from "./Components/DashBoard/Dashboard"; // Dashboard Component
import Classes from "./Components/Classes/Classes"; // New: Import Classes Component
import StudentAttendanceMark from "./Components/StudentAttendanceMark/StudentAttendanceMark"; // New: Import StudentAttendanceMark Component
import AttendanceReport from "./Components/AttendanceReport/AttendanceReport"; // New: Import AttendanceReport Component

// Dummy components for future use (if not already created)
const Settings = () => <div><h1>Settings Page</h1><p>Under Construction</p></div>;
const Schedule = () => <div><h1>Schedule Page</h1><p>Coming Soon</p></div>;

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Login />} /> {/* Default redirect to login */}
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* Private Routes */}
        {/* User must be logged in to access these routes */}

        {/* Student Registration Page */}
        <Route
          path="/student" // Consistent path for student registration form
          element={
            <PrivateRoute>
              <StudentRegistrationForm />
            </PrivateRoute>
          }
        />

        {/* Dashboard Page */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* Classes Page */}
        <Route
          path="/classes" // Route for the Classes component
          element={
            <PrivateRoute>
              <Classes />
            </PrivateRoute>
          }
        />

        {/* Mark Attendance Page */}
        <Route
          path="/student-attendance-mark/:courseId" // Route for Mark Attendance
          element={
            <PrivateRoute>
              <StudentAttendanceMark />
            </PrivateRoute>
          }
        />

        {/* Download Attendance Report Page */}
        <Route
          path="/attendance-report/:courseId" // Route for Attendance Report
          element={
            <PrivateRoute>
              <AttendanceReport />
            </PrivateRoute>
          }
        />

        {/* Future Private Routes for Settings and Schedule */}
        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <Settings />
            </PrivateRoute>
          }
        />
        <Route
          path="/schedule"
          element={
            <PrivateRoute>
              <Schedule />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
