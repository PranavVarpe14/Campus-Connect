import React, { useEffect, useState } from "react";
import axios from "axios";
const HodDashboardTable = () => {
    const [events, setEvents] = useState([]);

    useEffect(() => {
      fetchEvents();
    }, []);
  
    const fetchEvents = async () => {
      try {
        const res = await axios.post("http://localhost:4000/event/byDept", {
          department: JSON.parse(localStorage.getItem("user")).department
        });
        console.log(res.data.event );
        setEvents(res.data.event);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white">
      <div className="bg-black bg-opacity-70 p-8 rounded-lg shadow-lg w-full max-w-6xl">
        <h2 className="text-2xl font-bold mb-4 text-center text-yellow-400">Details Of Events</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-600">
            <thead>
              <tr className="bg-gray-800 text-yellow-400">
                <th className="border border-gray-600 p-2">Event No.</th>
                <th className="border border-gray-600 p-2">Event Name</th>
                <th className="border border-gray-600 p-2">Date</th>
                <th className="border border-gray-600 p-2">Time</th>
                <th className="border border-gray-600 p-2">Location</th>
                <th className="border border-gray-600 p-2">Coordinator</th>
                <th className="border border-gray-600 p-2">Total Enrolled</th>
              </tr>
            </thead>
            <tbody>
              {events.length > 0 ? (
                events.map((event, index) => (
                  <tr key={index} className="text-center border border-gray-600 bg-gray-700 hover:bg-gray-600">
                    <td className="border border-gray-600 p-2">{index + 1}</td>
                    <td className="border border-gray-600 p-2">{event.eventName}</td>
                    <td className="border border-gray-600 p-2">{event.date}</td>
                    <td className="border border-gray-600 p-2">{event.time}</td>
                    <td className="border border-gray-600 p-2">{event.location}</td>
                    <td className="border border-gray-600 p-2">{event.coordinators.map((item)=> {
                        <h1>         </h1>
                    })}</td>
                    <td className="border border-gray-600 p-2 text-yellow-400">{event.totalEnroll.length}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center p-4 text-red-400">No events available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HodDashboardTable;
