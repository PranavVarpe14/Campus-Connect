import { useState } from "react";
import axios from "axios";
import FacultyRegister from "./FacultyRegister";

const AdminDashboard = () => {
  const [hodName, setHodName] = useState("");
  const [hodEmail, setHodEmail] = useState("");
  const [hodPassword, setHodPassword] = useState("");
  const [selectedDept, setSelectedDept] = useState(""); // Default selection
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    hodName: "",
    hodEmail: "",
    hodPassword: "",
    selectedDept: "",
  });

  // Real-time validation checks
  const validateForm = () => {
    const errorObj = {};
    let valid = true;

    // HOD Name (must not be empty)
    if (!hodName.trim()) {
      errorObj.hodName = "HOD Name is required.";
      valid = false;
    }

    // HOD Email (valid format)
    if (!hodEmail.trim()) {
      errorObj.hodEmail = "Email is required.";
      valid = false;
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(hodEmail)) {
      errorObj.hodEmail = "Please enter a valid email address.";
      valid = false;
    }

    // HOD Password (min 8 characters, must contain letters and numbers)
    if (!hodPassword.trim()) {
      errorObj.hodPassword = "Password is required.";
      valid = false;
    } else if (hodPassword.length < 8 || !/[a-zA-Z]/.test(hodPassword) || !/\d/.test(hodPassword)) {
      errorObj.hodPassword = "Password must be at least 8 characters long and contain both letters and numbers.";
      valid = false;
    }

    // Selected Department (must not be empty)
    if (!selectedDept.trim()) {
      errorObj.selectedDept = "Please select a department.";
      valid = false;
    }

    setErrors(errorObj);
    return valid;
  };

  // Assign HOD to the Selected Department & Send Data to Backend
  const assignHod = async () => {
    if (!validateForm()) {
      return; // If validation fails, do not submit form
    }

    setLoading(true);
    try {
      await axios.post(
        "http://localhost:4000/hod/addhod",
        { hodName, hodEmail, hodPassword, selectedDept },
        { headers: { "Content-Type": "application/json" } }
      );

      alert("HOD assigned successfully!");

      // Clear Fields
      setHodName("");
      setHodEmail("");
      setHodPassword("");
      setSelectedDept("");
      setErrors({});
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Error assigning HOD. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="items-center min-h-screen bg-gray-900 text-white p-5">
      <h2 className="text-3xl font-bold mb-5 text-center">Admin Dashboard</h2>
      <div className="justify-evenly flex mb-20">
        <div>
          <h1 className="text-center text-2xl my-2">Add Faculty</h1>
          <FacultyRegister></FacultyRegister>
        </div>
        <div>
          <h1 className="text-center text-2xl my-2">Add Department</h1>
          <div className="w-full max-w-md bg-black mb-5 p-5 rounded">
            <h3 className="text-xl font-semibold mb-3 text-yellow-500">Select Department</h3>
            <input
              className="w-full p-2 bg-gray-700 text-white rounded"
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
            />
            {errors.selectedDept && <p className="text-red-500 text-sm">{errors.selectedDept}</p>}
          </div>
          <div className="w-full max-w-md bg-black mb-5 p-5 rounded">
            <h3 className="text-xl font-semibold text-yellow-500 mb-3">Assign HOD</h3>
            <input
              type="text"
              placeholder="Enter HOD Name"
              className="w-full p-2 bg-gray-700 text-white rounded mb-3"
              value={hodName}
              onChange={(e) => setHodName(e.target.value)}
            />
            {errors.hodName && <p className="text-red-500 text-sm">{errors.hodName}</p>}

            <input
              type="email"
              placeholder="Enter HOD Email"
              className="w-full p-2 bg-gray-700 text-white rounded mb-3"
              value={hodEmail}
              onChange={(e) => setHodEmail(e.target.value)}
            />
            {errors.hodEmail && <p className="text-red-500 text-sm">{errors.hodEmail}</p>}

            <input
              type="password"
              placeholder="Enter HOD Password"
              className="w-full p-2 bg-gray-700 text-white rounded mb-3"
              value={hodPassword}
              onChange={(e) => setHodPassword(e.target.value)}
            />
            {errors.hodPassword && <p className="text-red-500 text-sm">{errors.hodPassword}</p>}

            <button
              onClick={assignHod}
              className={`bg-yellow-500 w-full py-2 rounded ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
              disabled={loading}
            >
              {loading ? "Assigning..." : "Assign"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
