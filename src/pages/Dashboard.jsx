import { useNavigate } from "react-router-dom";
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleBusClick = () => navigate("/bus-list");
  const handleAttendanceClick = () => navigate("/attendance");

  return (
    <div className="dashboard-container">
      <h1>Welcome, {role?.toUpperCase()}</h1>

      {role === "student" || role === "teacher" ? (
        <div className="dashboard-cards">
          <div className="card" onClick={handleBusClick}>
            <img src="/images/bus.jpg" alt="Bus" />
            <h2>View Live Bus Location</h2>
          </div>
          <div className="card" onClick={handleAttendanceClick}>
            <img src="/images/attendance.jpg" alt="Attendance" />
            <h2>Mark Attendance</h2>
          </div>
        </div>
      ) : role === "driver" ? (
        <div className="dashboard-cards">
          <div className="card" onClick={handleBusClick}>
            <img src="/images/bus.jpg" alt="Bus" />
            <h2>Student Stop List</h2>
          </div>
        </div>
      ) : role === "admin" ? (
        <div className="dashboard-cards">
          <div className="card" onClick={handleBusClick}>
            <img src="/images/bus.jpg" alt="Bus" />
            <h2>All Buses & Students</h2>
          </div>
          <div className="card" onClick={handleAttendanceClick}>
            <img src="/images/attendance.jpg" alt="Attendance" />
            <h2>Attendance Summary</h2>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Dashboard;
