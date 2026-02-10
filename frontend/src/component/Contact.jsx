import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white p-6">
      <h1 className="text-4xl font-bold text-center mb-4 text-yellow-400">
        📞 Contact Us
      </h1>
      <p className="text-gray-300 text-center mb-8">
        Get in touch with us for any event-related queries!
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* General Contact */}
        <div className="bg-black bg-opacity-70 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold text-yellow-400">📍 General Inquiry</h2>
          <p className="text-gray-300">Have questions about Campus Connect?</p>
          <p className="mt-2">📧 Email: <span className="text-yellow-300">support@campusconnect.com</span></p>
          <p>📞 Phone: <span className="text-yellow-300">+91 98765 43210</span></p>
          <p>📍 Address: <span className="text-yellow-300">Your College Name, City, State</span></p>
        </div>

        {/* Event Specific Contacts */}
        <div className="bg-black bg-opacity-70 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold text-yellow-400">🎟 Event-Specific Queries</h2>
          <p className="text-gray-300">Reach out to event coordinators.</p>
          <ul className="mt-2 text-yellow-300">
            <li>📌 <strong>Computer Science HOD</strong> - hod.cs@campusconnect.com</li>
            <li>📌 <strong>Physics HOD</strong> - hod.physics@campusconnect.com</li>
            <li>📌 <strong>Maths HOD</strong> - hod.maths@campusconnect.com</li>
          </ul>
        </div>
      </div>

      {/* Technical Support */}
      <div className="bg-black bg-opacity-70 p-6 rounded-lg shadow-lg mt-8 text-center">
        <h2 className="text-xl font-bold text-yellow-400">💻 Technical Support</h2>
        <p className="text-gray-300">Facing login issues or event registration problems?</p>
        <p className="text-yellow-300">📧 Email: techsupport@campusconnect.com</p>
      </div>

      {/* FAQs */}
      <div className="bg-black bg-opacity-70 p-6 rounded-lg shadow-lg mt-8">
        <h2 className="text-xl font-bold text-yellow-400">❓ FAQs</h2>
        <p className="text-gray-300">Common questions related to event participation.</p>
        <ul className="mt-2 list-disc list-inside text-yellow-300">
          <li>How can I register for an event?</li>
          <li>What if I forget my login details?</li>
          <li>Can I register for multiple events?</li>
        </ul>
      </div>

      {/* Social Media Links */}
      <div className="flex justify-center space-x-4 mt-8">
        <a href="#" className="bg-yellow-500 hover:bg-yellow-600 p-2 rounded-lg">Facebook</a>
        <a href="#" className="bg-yellow-500 hover:bg-yellow-600 p-2 rounded-lg">Instagram</a>
        <a href="#" className="bg-yellow-500 hover:bg-yellow-600 p-2 rounded-lg">Twitter</a>
      </div>
    </div>
  );
};

export default Contact;
