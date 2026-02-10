 import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enrollmentNumber, setEnrollmentNumber] = useState("");
  const [department, setDepartment] = useState("");
  const [course, setCourse] = useState("");
  const [classYear, setClassYear] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [departments, setDepartments] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    getDept();
  }, []);

  const getDept = async () => {
    try {
      const res = await axios.get("http://localhost:4000/hod/getDepartment");
      setDepartments(res.data.dept || []);
    } catch (error) {
      console.log("Department Fetch Error:", error);
    }
  };

  // =======================
  // VALIDATION FUNCTION
  // =======================
  const validateForm = () => {
    let valid = true;
    const errorObj = {};

    // Full Name
    if (!fullName.trim() || !/^[a-zA-Z\s]+$/.test(fullName)) {
      errorObj.fullName = "Full Name must contain only letters and spaces.";
      valid = false;
    }

    // Email
    if (
      !email.trim() ||
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
    ) {
      errorObj.email = "Please enter a valid email address.";
      valid = false;
    }

    // Phone
    if (!phone.trim() || !/^\d{10}$/.test(phone)) {
      errorObj.phone = "Phone number must be exactly 10 digits.";
      valid = false;
    }

    // Enrollment Number
    if (!enrollmentNumber.trim() || !/^\d+$/.test(enrollmentNumber)) {
      errorObj.enrollmentNumber = "Enrollment Number must be numeric.";
      valid = false;
    }

    // Department
    if (!department) {
      errorObj.department = "Please select a department.";
      valid = false;
    }

    // Class Year
    if (!classYear) {
      errorObj.classYear = "Please select your class year.";
      valid = false;
    }

    // Course
    if (!course) {
      errorObj.course = "Please select a course.";
      valid = false;
    }

    // Password
    if (
      !password ||
      password.length < 8 ||
      !/[a-zA-Z]/.test(password) ||
      !/\d/.test(password)
    ) {
      errorObj.password =
        "Password must be at least 8 characters long and contain letters and numbers.";
      valid = false;
    }

    setErrors(errorObj);
    return valid;
  };

  // =======================
  // SUBMIT
  // =======================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validateForm()) return;

    const userData = {
      fullName,
      email,
      phone,
      password,
      department,
      enrollmentNumber,
      course,
      classYear,
    };

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:4000/student/register",
        userData
      );

      setMessage(response.data.msg);
      alert(response.data.msg);

      navigate("/");

    } catch (error) {
      console.error("Error during registration:", error);

      setMessage(
        error.response?.data?.msg || "Registration failed. Try again!"
      );
    } finally {
      setLoading(false);
    }
  };

  // =======================
  // REAL TIME FIELD VALIDATION (optional)
  // =======================
  const handleNameChange = (value) => {
    setFullName(value);
    if (!/^[a-zA-Z\s]*$/.test(value)) {
      setErrors((prev) => ({
        ...prev,
        fullName: "Only letters and spaces allowed.",
      }));
    } else {
      setErrors((prev) => ({ ...prev, fullName: "" }));
    }
  };

  const handleEmailChange = (value) => {
    setEmail(value);
    if (
      value &&
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)
    ) {
      setErrors((prev) => ({
        ...prev,
        email: "Invalid email format.",
      }));
    } else {
      setErrors((prev) => ({ ...prev, email: "" }));
    }
  };

  const handlePhoneChange = (value) => {
    const onlyDigits = value.replace(/\D/g, "");
    setPhone(onlyDigits);

    if (onlyDigits && !/^\d{0,10}$/.test(onlyDigits)) {
      setErrors((prev) => ({
        ...prev,
        phone: "Only digits allowed.",
      }));
    } else if (onlyDigits.length > 0 && onlyDigits.length < 10) {
      setErrors((prev) => ({
        ...prev,
        phone: "Phone must be 10 digits.",
      }));
    } else {
      setErrors((prev) => ({ ...prev, phone: "" }));
    }
  };

  const handleEnrollChange = (value) => {
    const onlyDigits = value.replace(/\D/g, "");
    setEnrollmentNumber(onlyDigits);

    if (onlyDigits && !/^\d+$/.test(onlyDigits)) {
      setErrors((prev) => ({
        ...prev,
        enrollmentNumber: "Only digits allowed.",
      }));
    } else {
      setErrors((prev) => ({ ...prev, enrollmentNumber: "" }));
    }
  };

  // =======================
  // UI
  // =======================
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white">
      <div className="bg-black bg-opacity-70 p-8 rounded-lg shadow-lg w-96 text-center">
        <h2 className="text-2xl font-bold mb-4">Campus Connect</h2>

        {message && <p className="text-yellow-400 mb-3">{message}</p>}

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          {/* FULL NAME */}
          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full p-2 bg-gray-800 text-white rounded"
              value={fullName}
              onChange={(e) => handleNameChange(e.target.value)}
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm">{errors.fullName}</p>
            )}
          </div>

          {/* EMAIL */}
          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-2 bg-gray-800 text-white rounded"
              value={email}
              onChange={(e) => handleEmailChange(e.target.value)}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>

          {/* PHONE */}
          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Phone Number</label>
            <input
              type="text"
              placeholder="Enter your phone number"
              className="w-full p-2 bg-gray-800 text-white rounded"
              value={phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              maxLength={10}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone}</p>
            )}
          </div>

          {/* DEPARTMENT */}
          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Department</label>

            <div className="flex flex-wrap gap-2">
              {departments?.map((dept) => (
                <button
                  key={dept._id || dept.department}
                  type="button"
                  className={`p-2 rounded ${
                    department === dept.department
                      ? "bg-yellow-500 text-black"
                      : "bg-gray-800 text-white"
                  }`}
                  onClick={() => setDepartment(dept.department)}
                >
                  {dept.department}
                </button>
              ))}
            </div>

            {errors.department && (
              <p className="text-red-500 text-sm">{errors.department}</p>
            )}
          </div>

          {/* ENROLLMENT */}
          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Enrollment Number</label>
            <input
              type="text"
              placeholder="Enter Enrollment Number"
              className="w-full p-2 bg-gray-800 text-white rounded"
              value={enrollmentNumber}
              onChange={(e) => handleEnrollChange(e.target.value)}
            />
            {errors.enrollmentNumber && (
              <p className="text-red-500 text-sm">{errors.enrollmentNumber}</p>
            )}
          </div>

          {/* CLASS */}
          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Class</label>
            <select
              className="w-full p-2 bg-gray-800 text-white rounded"
              value={classYear}
              onChange={(e) => setClassYear(e.target.value)}
            >
              <option value="">Select Class</option>
              <option value="first-year">First Year</option>
              <option value="second-year">Second Year</option>
              <option value="third-year">Third Year</option>
            </select>
            {errors.classYear && (
              <p className="text-red-500 text-sm">{errors.classYear}</p>
            )}
          </div>

          {/* COURSE */}
          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Course</label>
            <select
              className="w-full p-2 bg-gray-800 text-white rounded"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            >
              <option value="">Select Course</option>
              <option value="bsc">BSc</option>
              <option value="ba">BA</option>
              <option value="bcom">BCom</option>
              <option value="bsc-computer-science">BSc Computer Science</option>
              <option value="bvoc">BVoc</option>
            </select>
            {errors.course && (
              <p className="text-red-500 text-sm">{errors.course}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Password</label>
            <input
              type="password"
              placeholder="Create a password"
              className="w-full p-2 bg-gray-800 text-white rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password}</p>
            )}
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full p-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-3">
          Already have an account?{" "}
          <a href="/login" className="text-yellow-400">
            Login here
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
