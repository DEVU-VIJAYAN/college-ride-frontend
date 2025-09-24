import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

const Landing = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="landing-container">
      <div className="overlay">
        <h1 className="landing-text">
          CollegeRide - A Smart Bus Attendance & Tracking Application
        </h1>
      </div>
    </div>
  );
};

export default Landing;
