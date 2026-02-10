import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const Ticket = () => {
  const [event, setEvent] = useState();
  useEffect(() => {
    fetchEvents();
  }, []);
  const fetchEvents = async () => {
    try {
      const res = await axios.post("http://localhost:4000/event/ticket", { _id: JSON.parse(localStorage.getItem("ticket")) });
      setEvent(res.data.event);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      className=" w-full max-w-2xl mx-auto print:w-full print:max-w-none print:border print:border-gray-700 print:shadow-none"
    >
      <h1 className="text-3xl text-center font-bold my-4">Event Ticket</h1>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700  text-yellow-400 shadow-2xl rounded-2xl overflow-hidden p-8 border border-gray-300 print:shadow-none print:border-black"
      >
        <motion.h2
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-extrabold tracking-wide print:text-3xl"
        >
          {event?.eventName}
        </motion.h2>
        <p className="text-lg mt-4 italic print:text-sm">{event?.description}</p>
        <div className="mt-6 space-y-3 text-gray-800 print:text-black text-lg">
          {event?.department && (
            <span className="bg-blue-600 px-4 py-2 my-4 rounded-lg text-white shadow-lg print:bg-gray-200 print:text-black print:shadow-none">
              {event.department}
            </span>
          )}
          <div className="flex">
           <span className="bg-yellow-600 px-4 py-2 my-4 rounded-lg text-white shadow-lg print:bg-gray-200 print:text-black print:shadow-none">
             Student Name : {JSON.parse(localStorage.getItem("user")).fullName}
            </span>
            </div>
          <div className="flex">
           <span className="bg-cyan-600 px-4 py-2 rounded-lg text-white shadow-lg print:bg-gray-200 print:text-black print:shadow-none">
              Ticket Id: {JSON.parse(localStorage.getItem("user"))._id}
            </span>
            </div>
          <div className="flex items-center text-yellow-400 my-4 gap-3">
            📅 <span>{event?.date || "TBA"}</span>
          </div>
          <div className="flex items-center text-yellow-400 gap-3">
            ⏰ <span>{event?.time || "TBA"}</span>
          </div>
          <div className="flex items-center text-yellow-400 gap-3">
            📍 <span>{event?.location || "TBA"}</span>
          </div>
        </div>
        <div className="mt-8">
          <p className="text-lg text-yellow-400 print:text-black font-semibold">Coordinators:</p>
          <ul className="text-lg mt-3 space-y-2">
            {event?.coordinators?.map((coord, index) => (
              <li key={index} className="flex justify-between bg-gray-100 p-3 rounded-lg shadow-md print:bg-transparent print:shadow-none">
                <span>{coord.name}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex justify-between items-center">
          <span
            className={
              event?.status === "Upcoming"
                ? "bg-yellow-500 px-4 py-2 rounded-lg text-black shadow-md print:bg-yellow-200 print:shadow-none"
                : event?.status === "Ongoing"
                ? "bg-green-500 px-4 py-2 rounded-lg text-white shadow-md print:bg-green-200 print:text-black print:shadow-none"
                : "bg-red-500 px-4 py-2 rounded-lg text-white shadow-md print:bg-red-200 print:text-black print:shadow-none"
            }
          >
            {event?.status}
          </span>
          <span className="text-green-600 text-2xl print:text-black">Confirmed!! ✅</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Ticket;
