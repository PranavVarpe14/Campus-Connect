import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);
  const navigate = useNavigate();
  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:4000/event/getEvent");
      setEvents(res.data.event);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };
  const  Enroll= async (e) => {
    const eventId = e.target.value;
    localStorage.setItem("ticket",JSON.stringify(eventId))
    const studentId = JSON.parse(localStorage.getItem("user"))._id;
    try {
      const res = await axios.post("http://localhost:4000/event/enroll",{
        eventId,studentId
      });
      alert(res.data.message);
      localStorage.setItem("user",JSON.stringify(res.data.user));
      navigate("/ticket")
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  return (
    <div className="p-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 min-h-screen text-white">
      <h1 className="text-3xl font-extrabold text-yellow-400 text-center mb-6">
        🎉 Upcoming Events!!
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event._id}
            className="bg-gray-800 bg-opacity-90 p-6 rounded-2xl shadow-xl border border-gray-700 hover:shadow-2xl transition-all"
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

            <div className="mt-4">
              <h3 className="text-lg font-semibold text-yellow-400">👨‍💼 Coordinators</h3>
              <div className="mt-2 space-y-2">
                {event.coordinators?.map((item, index) => (
                  <div
                    key={index}
                    className="bg-gray-700 p-3 rounded-md flex justify-between items-center"
                  >
                    <p className="text-md font-semibold text-gray-100 flex items-center">
                      <span className="text-blue-400 text-xl">🧑‍💼</span> {/* Blue-colored icon */}
                      <span className="ml-2">{item.name}</span>
                    </p>
                    <span className="text-xs font-bold bg-yellow-500 text-black px-3 py-1 rounded-full">
                      {item.task}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              value={event._id}
              onClick={Enroll}
              className="mt-4 w-full bg-green-500 text-black p-2 rounded-lg font-semibold shadow-md hover:bg-green-600 transition-all"
            >
              ✅ Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
