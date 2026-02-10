import React, { useEffect, useState } from "react";
import axios from "axios";
const EnrollStudent = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchEvents();
}, []);

const fetchEvents = async () => {
    try {
        const res = await axios.post("http://localhost:4000/event/enrollStudent", {
            _id: JSON.parse(localStorage.getItem("eventId")),
        });
        console.log(res.data.student);
        setStudents(res.data.student);
    } catch (error) {
        console.error("Error fetching events:", error);
    }
};
  return (
    <div className="flex justify-center  min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white">
      <div className="bg-black bg-opacity-70 p-8 rounded-lg shadow-lg w-full max-w-6xl">
        <h2 className="text-2xl font-bold mb-4 text-center text-yellow-400">Total Enrolled Students</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-600">
            <thead>
              <tr className="bg-gray-800 text-yellow-400">
                <th className="border border-gray-600 p-2">Student Name</th>
                <th className="border border-gray-600 p-2">Phone Number</th>
                <th className="border border-gray-600 p-2">Class</th>
                <th className="border border-gray-600 p-2">Course</th>
                <th className="border border-gray-600 p-2">Department</th>
                <th className="border border-gray-600 p-2">Enrollment Number</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((student, index) => (
                  <tr key={index} className="text-center border border-gray-600 bg-gray-700 hover:bg-gray-600">
                    <td className="border border-gray-600 p-2">{student.fullName}</td>
                    <td className="border border-gray-600 p-2">{student.phone}</td>
                    <td className="border border-gray-600 p-2">{student.classYear}</td>
                    <td className="border border-gray-600 p-2">{student.course}</td>
                    <td className="border border-gray-600 p-2">{student.department}</td>
                    <td className="border border-gray-600 p-2 text-yellow-400">{student.enrollmentNumber}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center p-4 text-red-400">No students enrolled</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EnrollStudent;
