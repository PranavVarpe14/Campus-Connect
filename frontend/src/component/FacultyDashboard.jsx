import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function FacultyDashboard() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.post("http://localhost:4000/event/byFaculty", {
        coordinatorId: JSON.parse(localStorage.getItem("user"))._id
      });
      console.log(res.data.event );
      setEvents(res.data.event);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };
  const navigate = useNavigate()
const update = (e) =>{
   localStorage.setItem("eventId",JSON.stringify(e.target.value))
   navigate("/updateEvent")
}
const totalRegister = (e) =>{
   localStorage.setItem("eventId",JSON.stringify(e.target.value))
   navigate("/enrollStudent")
}
  return (
    <div className="p-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 min-h-screen text-white">
      <h1 className="text-3xl font-extrabold text-yellow-400 text-center mb-6">
        🎓 Faculty Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event._id}
            className="bg-gray-800 bg-opacity-90 p-6 rounded-2xl shadow-xl border border-gray-700 transition-transform hover:scale-105 hover:shadow-2xl"
          >
            <h2 className="text-lg font-bold text-yellow-400">
              📌 Department: <span className="text-yellow-300">{event.department}</span>
            </h2>

            <h2 className="text-xl font-bold text-yellow-300 mt-2">{event.eventName}</h2>

            <p className="text-gray-300 mt-2">
              <strong>Description:</strong> {event.description}
            </p>

            <div className="flex justify-between items-center text-gray-400 text-sm mt-4">
              <span>📅 {event.date}</span>
              <span>⏰ {event.time}</span>
            </div>

            <p className="text-gray-400 text-sm mt-2">📍 Location: {event.location}</p>
            <p className="text-gray-400 text-sm mt-2">  total Enrolled: {(event.totalEnroll).length}</p>

            <div className="mt-4">
              <h3 className="text-lg font-semibold text-yellow-400">👨‍💼 Coordinators</h3>
              <div className="mt-2 space-y-2">
                {event.coordinators?.map((item, index) => (
                  <div key={index} className="bg-gray-700 mb-4 p-3 rounded-md flex justify-between items-center">
                    <p className="text-md font-semibold text-gray-100 flex items-center">
                      <span className="text-blue-400 text-xl">🧑‍💼</span> {/* Blue-colored icon */}
                      <span className="ml-2">{item.name}</span>
                    </p>
                    <span className="text-xs font-bold bg-yellow-500 text-black px-3 py-1 rounded-full">
                      {item.task}<span className="text-white text-xl">{item.progress}%</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
           <div className="flex justify-between">
           <button
              
              type="button"
              value={event._id}
              onClick={update}
              className=" w-full m-4 bg-yellow-500 text-black p-2 rounded-lg font-semibold shadow-md hover:bg-yellow-600 transition-all"
            >
              ✏️ Update Event
            </button>
            <button
              
              type="button"
              value={event._id}
              onClick={totalRegister}
              className=" w-full m-4 bg-yellow-500 text-black p-2 rounded-lg font-semibold shadow-md hover:bg-yellow-600 transition-all"
            >
              Show Enrolled Students
            </button>
           </div>
          </div>
        ))}
      </div>
    </div>
  );
}
