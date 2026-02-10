import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white p-6">
      <div className="bg-black bg-opacity-70 p-8 rounded-lg shadow-lg w-3/4 mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4 text-yellow-400">
          🎭 About Campus Connect
        </h1>
        <p className="text-gray-300 text-center mb-8 italic">
          "Your Campus, Your Events, One Platform!"
        </p>

        {/* Introduction Section */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 mb-6 transition-all hover:shadow-xl">
          <h2 className="text-2xl font-bold text-yellow-400">📌 What is Campus Connect?</h2>
          <p className="text-gray-300 mt-2">
            Campus Connect is an event management system designed for colleges to
            <strong> organize, manage, and track campus events seamlessly.</strong>
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 mb-6 transition-all hover:shadow-xl">
          <h2 className="text-2xl font-bold text-yellow-400">🚀 Our Mission & Vision</h2>
          <p className="text-gray-300 mt-2">
            Our mission is to <strong>simplify event coordination</strong> in colleges by offering an easy-to-use digital platform.
          </p>
        </div>

        {/* How It Works Section */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 mb-6 transition-all hover:shadow-xl">
          <h2 className="text-2xl font-bold text-yellow-400">🔍 How It Works?</h2>
          <ul className="list-disc list-inside text-gray-300 mt-2">
            <li>✅ <strong>Admin</strong> – Adds departments, HODs & assigns permissions</li>
            <li>✅ <strong>HODs & Coordinators</strong> – Create & manage departmental events</li>
            <li>✅ <strong>Faculty</strong> – Track assigned tasks & update progress</li>
            <li>✅ <strong>Students</strong> – Register for events & get digital tickets</li>
          </ul>
        </div>

        {/* Key Features */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 mb-6 transition-all hover:shadow-xl">
          <h2 className="text-2xl font-bold text-yellow-400">✨ Key Features</h2>
          <ul className="list-disc list-inside text-gray-300 mt-2">
            <li>🎟 <strong>Event Registration & Digital Tickets</strong></li>
            <li>📊 <strong>Role-Based Access for Admin, Faculty & Students</strong></li>
            <li>📅 <strong>View & Manage Upcoming Events</strong></li>
            <li>📝 <strong>Track Event Progress & Reports</strong></li>
          </ul>
        </div>

        {/* Meet the Team (Optional) */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 mb-6 transition-all hover:shadow-xl">
          <h2 className="text-2xl font-bold text-yellow-400">🤝 Meet the Team</h2>
          <p className="text-gray-300 mt-2">
            Our dedicated team of students and faculty members built this platform to make event management effortless.
          </p>
        </div>

        {/* Impact & Benefits */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 transition-all hover:shadow-xl">
          <h2 className="text-2xl font-bold text-yellow-400">🌟 Why Choose Campus Connect?</h2>
          <p className="text-gray-300 mt-2">
            Campus Connect streamlines the entire event lifecycle, reducing paperwork and ensuring seamless event coordination.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
