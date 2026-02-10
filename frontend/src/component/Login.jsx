import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [role, setRole] = useState("student"); // Default role
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setErrors((prev) => ({
      ...prev,
      email: validateEmail(e.target.value) ? "" : "Invalid email format",
    }));
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setErrors((prev) => ({
      ...prev,
      password: e.target.value.length >= 6 ? "" : "Password must be at least 6 characters",
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setErrors((prev) => ({ ...prev, email: "Invalid email format" }));
      return;
    }
    if (password.length < 6) {
      setErrors((prev) => ({ ...prev, password: "Password must be at least 6 characters" }));
      return;
    }
    try {
      let endpoint = "";
      if (role === "student") {
        endpoint = "http://localhost:4000/student/login";
      } else if (role === "faculty") {
        endpoint = "http://localhost:4000/faculty/login";
      } else if (role === "hod") {
        endpoint = "http://localhost:4000/hod/login";
      }
      if (role == "admin") {
        if(password=="alankar" && "alankar@gmail.com")
          navigate("/admin")
        else
          alert("Invalid credentials")
      } else {
        const response = await axios.post(endpoint, { email, password });
        localStorage.setItem("user", JSON.stringify(response.data.user));
        setMessage("Login Successful!");

        if (role === "student") navigate("/events");
        else if (role === "faculty") navigate("/facultydashboard");
        else if (role === "hod") navigate("/eventcreation");
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white">
      <div className="bg-black bg-opacity-70 p-8 rounded-lg shadow-lg w-96 text-center">
        <h2 className="text-2xl font-bold mb-4">Campus Connect</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Role</label>
            <select className="w-full p-2 bg-gray-800 text-white rounded" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="hod">HOD</option>
              <option value="admin">admin</option>
            </select>
          </div>

          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Email</label>
            <input type="email" placeholder="Enter your email" className="w-full p-2 bg-gray-800 text-white rounded"
              value={email} onChange={handleEmailChange} required />
            {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
          </div>

          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Password</label>
            <input type="password" placeholder="Enter your password" className="w-full p-2 bg-gray-800 text-white rounded"
              value={password} onChange={handlePasswordChange} required />
            {errors.password && <p className="text-red-400 text-sm">{errors.password}</p>}
          </div>

          <button type="submit" className="w-full p-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded">Login</button>
        </form>

        {message && <p className="mt-3 text-red-400">{message}</p>}

        <p className="mt-3">
          Don't have an account? <a href="/register" className="text-yellow-400 ml-1">Sign Up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
