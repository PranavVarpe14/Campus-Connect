import { useState, useEffect } from "react";
import axios from "axios";

export default function UpdateEvent() {
    const [eventName, setEventName] = useState("");
    const [time, setTime] = useState("");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Upcoming");
    const [progress, setProgress] = useState(0);
    const [event, setEvent] = useState([]);

    useEffect(() => {
        getData()
   },[])


    const getData = async () => {
        try {
            const response = await axios.post("http://localhost:4000/event/getData", {
                _id: JSON.parse(localStorage.getItem("eventId"))
            });
            
            setEvent(response.data.event);
            // console.log(response.data.event.eventName);
            

        } catch (error) {
            console.error("Error creating event:", error);
            alert("Failed to create event. Please try again.");
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white">
            <h1 className="text-3xl font-extrabold text-yellow-400 text-center mb-6">
                🎭 Update Event
            </h1>

            <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-lg">
                <h2 className="text-xl font-bold text-yellow-300 text-center mb-4">
                    Welcome, {JSON.parse(localStorage.getItem("user")).name}! <br />
                    Department: {JSON.parse(localStorage.getItem("user")).department}
                </h2>

                <form >

                    {/* {(event)?.map((item) => ( */}
                        <>
                            <label className="block text-yellow-400 mb-2">📌 Event Name:</label>
                            <input
                                type="text"
                                className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded mb-3"
                                value={event.eventName}
                                onChange={(e) => setEventName(e.target.value)}
                                disabled
                            />

                            {/* Event Time & Date */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-yellow-400 mb-2">⏰ Time:</label>
                                    <input
                                        type="time"
                                        className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded"
                                        onChange={(e) => setTime(e.target.value)} 
                                        value={event.time}
                                    />
                                </div>

                                <div>
                                    <label className="block text-yellow-400 mb-2">📅 Date:</label>
                                    <input
                                        type="date"
                                        className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded"
                                        value={event.date}
                                        onChange={(e) => setDate(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Event Location */}
                            <label className="block text-yellow-400 mt-3 mb-2">📍 Location:</label>
                            <input
                                type="text"
                                className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded mb-3"
                                value={event.location}
                                onChange={(e) => setLocation(e.target.value)}
                                required
                            />
                            <label className="block text-yellow-400 mb-2">status :</label>
                            <select
                                className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded mb-3"
                                value={event.status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <option value="Upcoming">Upcoming</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                                <option value="Registration Closed">Registration Closed</option>
                            </select>
                            {/* Description */}
                            <label className="block text-yellow-400 mb-2">📝 Description:</label>
                            <textarea
                                className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded mb-3"
                                value={event.description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            ></textarea>

                            <div>
                                <label className="text-lg font-medium">Progress</label>
                                <div className="relative w-full bg-gray-200 rounded-full h-3 mt-2">
                                    <div className="absolute top-0 left-0 h-3 bg-blue-600 rounded-full" style={{ width: `${progress}%` }}></div>
                                </div>
                                <input type="range" min="0" max="100" value={event.progress} onChange={(e) => setProgress(e.target.value)} className="w-full mt-2" />
                                <p className="text-gray-600 text-center mt-1">{progress}% completed</p>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-green-500 text-black p-2 rounded mt-4 font-semibold shadow-md hover:bg-green-600 transition-all"
                            >
                                ✅ save
                            </button>
                        </>
                    {/* ))} */}

                </form>
            </div>
        </div>
    );
}
