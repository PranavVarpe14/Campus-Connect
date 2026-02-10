import { useState, useEffect } from "react";
import axios from "axios";

export default function EventCreation() {
    const [eventName, setEventName] = useState("");
    const [time, setTime] = useState("");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");
    const [coordinators, setCoordinators] = useState([{ coordinator: "", task: "", name: "" }]);
    const [facultyList, setFacultyList] = useState([]);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        axios.post("http://localhost:4000/faculty/get", {
            department: JSON.parse(localStorage.getItem("user")).department
        })
            .then((response) => setFacultyList(response.data.user))
            .catch((error) => console.error("Error fetching faculty:", error));
    }, []);

    const handleAddCoordinator = () => {
        setCoordinators([...coordinators, { coordinator: "", task: "", name: "" }]);
    };

    const handleCoordinatorChange = (index, field, value) => {
        const updatedCoordinators = [...coordinators];
        updatedCoordinators[index][field] = value;
        setCoordinators(updatedCoordinators);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Reset errors before validation
        setErrors({});

        // Validate the form fields
        const validationErrors = {};

        // Time validation (6 AM to 9 PM)
        const selectedTime = new Date(`1970-01-01T${time}:00`);
        const startTime = new Date("1970-01-01T06:00:00");
        const endTime = new Date("1970-01-01T21:00:00");
        if (selectedTime < startTime || selectedTime > endTime) {
            validationErrors.time = "Event time must be between 6:00 AM and 9:00 PM.";
        }

        // Date validation (must be tomorrow or later)
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1); // Tomorrow's date

        const selectedDate = new Date(date);
        if (selectedDate < tomorrow) {
            validationErrors.date = "Event date must be tomorrow or later.";
        }

        // If there are validation errors, show them and prevent form submission
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const eventData = {
            eventName,
            description,
            coordinators,
            time,
            date,
            location
        };
        console.log(eventData);

        try {
            const response = await axios.post("http://localhost:4000/event/create", {
                eventData,
                department: JSON.parse(localStorage.getItem("user")).department,
                hodId: JSON.parse(localStorage.getItem("user"))._id,
            });
            alert(response.data.message);
            setEventName("");
            setTime("");
            setDate("");
            setLocation("");
            setDescription("");
            setCoordinators([{ coordinator: "", task: "", name: "" }]);
        } catch (error) {
            console.error("Error creating event:", error);
            alert("Failed to create event. Please try again.");
        }
    };

    const [events, setEvents] = useState([]);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const res = await axios.post("http://localhost:4000/event/byDept", {
                department: JSON.parse(localStorage.getItem("user")).department
            });
            console.log(res.data.event);
            setEvents(res.data.event);
        } catch (error) {
            console.error("Error fetching events:", error);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white">
            <h1 className="text-3xl font-extrabold text-yellow-400 text-center mb-6">
                🎭 Create a New Event
            </h1>

            <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-lg">
                <h2 className="text-xl font-bold text-yellow-300 text-center mb-4">
                    Welcome, {JSON.parse(localStorage.getItem("user")).name}! <br />
                    Department: {JSON.parse(localStorage.getItem("user")).department}
                </h2>

                <form onSubmit={handleSubmit}>
                    {/* Event Name */}
                    <label className="block text-yellow-400 mb-2">📌 Event Name:</label>
                    <input
                        type="text"
                        className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded mb-3"
                        value={eventName}
                        onChange={(e) => setEventName(e.target.value)}
                        required
                    />

                    {/* Event Time & Date */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-yellow-400 mb-2">⏰ Time:</label>
                            <input
                                type="time"
                                className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                required
                            />
                            {errors.time && <p className="text-red-500 text-sm">{errors.time}</p>}
                        </div>

                        <div>
                            <label className="block text-yellow-400 mb-2">📅 Date:</label>
                            <input
                                type="date"
                                className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />
                            {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}
                        </div>
                    </div>

                    {/* Event Location */}
                    <label className="block text-yellow-400 mt-3 mb-2">📍 Location:</label>
                    <input
                        type="text"
                        className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded mb-3"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                    />

                    {/* Description */}
                    <label className="block text-yellow-400 mb-2">📝 Description:</label>
                    <textarea
                        className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded mb-3"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    ></textarea>

                    {/* Coordinators */}
                    <label className="block text-yellow-400 mb-2">👨‍💼 Assign Coordinators:</label>
                    {coordinators.map((coord, index) => (
                        <div key={index} className="mb-3 p-3 bg-gray-700 rounded-lg">
                            {/* Select Coordinator */}
                            <select
                                className="w-full p-2 bg-gray-800 text-white border border-gray-600 rounded mb-2"
                                value={coord.coordinator}
                                onChange={(e) => {
                                    const selectedFaculty = facultyList.find(f => f._id === e.target.value);
                                    handleCoordinatorChange(index, "coordinator", e.target.value);
                                    handleCoordinatorChange(index, "name", selectedFaculty?.fullName || "");
                                }}
                                required
                            >
                                <option value="">Select Coordinator</option>
                                {facultyList.map((faculty) => (
                                    <option key={faculty._id} value={faculty._id}>
                                        {faculty.fullName}
                                    </option>
                                ))}
                            </select>

                            {/* Assign Task */}
                            <input
                                type="text"
                                className="w-full p-2 bg-gray-800 text-white border border-gray-600 rounded"
                                value={coord.task}
                                onChange={(e) => handleCoordinatorChange(index, "task", e.target.value)}
                                placeholder="Assign Task"
                                required
                            />
                        </div>
                    ))}

                    {/* Add More Coordinators Button */}
                    <button
                        type="button"
                        className="w-full bg-blue-500 text-white p-2 rounded mt-2 hover:bg-blue-600 transition-all"
                        onClick={handleAddCoordinator}
                    >
                        ➕ Add More Coordinators
                    </button>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-green-500 text-black p-2 rounded mt-4 font-semibold shadow-md hover:bg-green-600 transition-all"
                    >
                        ✅ Create Event
                    </button>
                </form>
            </div>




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
                                            <td className="border border-gray-600 p-2">{event.coordinators?.map((item) => (
                                                <h1>{item.name}</h1>
                                            ))}</td>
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
}
