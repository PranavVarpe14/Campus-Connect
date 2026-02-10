import { useEffect, useState } from "react";
import axios from "axios";

function Reports() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const res = await axios.get("http://localhost:5000/api/events/reports");
    setEvents(res.data);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-center text-blue-600 mb-4">Event Reports</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="border border-gray-300 p-2">Event Name</th>
                <th className="border border-gray-300 p-2">Date</th>
                <th className="border border-gray-300 p-2">Progress</th>
                <th className="border border-gray-300 p-2">Faculty Updates</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.event_id} className="border border-gray-300 text-gray-700">
                  <td className="border border-gray-300 p-2">{event.event_name}</td>
                  <td className="border border-gray-300 p-2">{event.event_date}</td>
                  <td className="border border-gray-300 p-2 font-semibold text-blue-600">{event.progress}%</td>
                  <td className="border border-gray-300 p-2">
                    {event.faculty_updates.length > 0 ? (
                      event.faculty_updates.map((update) => (
                        <p key={update.faculty_id} className="text-sm text-gray-600">
                          <span className="font-medium text-gray-800">{update.faculty_name}:</span> {update.comment} (<span className="text-green-600">{update.progress}%</span>)
                        </p>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">No updates available</p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;
