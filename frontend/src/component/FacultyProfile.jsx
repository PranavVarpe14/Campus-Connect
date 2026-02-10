import React, { useEffect, useState } from "react";

const FacultyProfile = () => {
  const [faculty, setFaculty] = useState(null);

  useEffect(() => {
    // Fetch faculty details from local storage (or API)
    const userData = JSON.parse(localStorage.getItem("user"));
    if (userData) {
      setFaculty(userData);
    }
  }, []);

  if (!faculty) {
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
          <div className="w-28 h-28 rounded-full bg-yellow-500 flex items-center justify-center text-4xl font-bold text-black">
            {faculty.fullName[0]} {/* First Letter of Name */}
          </div>
        </div>

        {/* Faculty Details */}
        <h2 className="text-3xl font-bold mt-4 text-yellow-400">{faculty.fullName}</h2>
        <p className="text-gray-300 mt-1">{faculty.department} Department</p>

        <div className="mt-4 text-left space-y-3 text-gray-300">
          <p><span className="text-yellow-400">📧 Email:</span> {faculty.email}</p>
          <p><span className="text-yellow-400">📞 Phone:</span> {faculty.phone}</p>
          <p><span className="text-yellow-400">🆔 UID:</span> {faculty.uid}</p>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-between">
          <button className="bg-yellow-500 hover:bg-yellow-600 px-5 py-2 rounded-lg text-black font-semibold">
            Edit Profile
          </button>
          <button className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg text-white font-semibold">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default FacultyProfile;
