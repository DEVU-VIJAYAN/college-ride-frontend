import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [busAssigned, setBusAssigned] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busList, setBusList] = useState([]);

  useEffect(() => {
    setBusList(["Bus 1", "Bus 2", "Bus 3"]);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      await API.post("/users/register", {
        name,
        email,
        password,
        role,
        busAssigned: role === "student" ? busAssigned : null,
      });
      setSuccess("User registered successfully!");
      setError("");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
      setSuccess("");
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Register</h2>
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
        <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="driver">Bus Driver</option>
          <option value="admin">Admin</option>
        </select>

        {role === "student" && (
          <select value={busAssigned} onChange={(e) => setBusAssigned(e.target.value)}>
            <option value="">Select Bus</option>
            {busList.map((bus, idx) => (
              <option key={idx} value={bus}>{bus}</option>
            ))}
          </select>
        )}

        <button type="submit">Register</button>
        <p className="links">Already have an account? <span onClick={() => navigate("/login")}>Login</span></p>
      </form>
    </div>
  );
};

export default Register;
