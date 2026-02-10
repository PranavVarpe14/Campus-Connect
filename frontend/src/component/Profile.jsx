import React, { useEffect, useState } from "react";
import {Link} from 'react-router-dom';

const Profile = () => {
  const [student, setStudent] = useState(null);
  useEffect(() => {
    // Fetch student details from local storage (or API)
    const userData = JSON.parse(localStorage.getItem("user"));
    if (userData) {
      setStudent(userData);
    }
  }, []);

  if (!student) {
    return (
      <div className="h-screen flex items-center justify-center text-white text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white p-6 flex items-center justify-center">
      <div className="bg-black bg-opacity-70 p-8 rounded-2xl shadow-lg w-full max-w-lg text-center">
        {/* Profile Image */}
        <div className="flex justify-center">
          <div className="w-28 h-28 rounded-full bg-yellow-500 flex items-center justify-center text-4xl font-bold">
            {student.fullName[0]} {/* First Letter of Name */}
          </div>
        </div>

        {/* Student Details */}
        <h2 className="text-3xl font-bold mt-4 text-yellow-400">{student.fullName}</h2>
        <p className="text-gray-300 mt-1">{student.classYear} - {student.course}</p>
        <p className="text-gray-400 mt-1">{student.department} Department</p>

        <div className="mt-4 text-left space-y-3 text-gray-300">
          <p><span className="text-yellow-400">📧 Email:</span> {student.email}</p>
          <p><span className="text-yellow-400">📞 Phone:</span> {student.phone}</p>
          {student.enrollmentNumber &&(<p><span className="text-yellow-400">🎓 Enrollment No:</span> {student.enrollmentNumber}</p>)}
          {student.uid &&(<p><span className="text-yellow-400">🎓 uid:</span> {student.uid}</p>)}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-between">
          <button className="bg-yellow-500 hover:bg-yellow-600 px-5 py-2 rounded-lg text-black font-semibold">
            Edit Profile
          </button>
          <Link to="/" onClick={localStorage.clear()} className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg text-white font-semibold">
            Logout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;
