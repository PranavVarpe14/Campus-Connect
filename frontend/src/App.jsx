import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./component/Login";
import Home from "./component/Home";
import Register from "./component/Register";
import AdminDashboard from "./component/AdminDashboard";
import  Ticket from "./component/Ticket"
import  Reports from "./component/Reports"
import FacultyDashboard from "./component/FacultyDashboard";
import Contact from "./component/Contact";
import About from "./component/About";
import Navbar from "./component/Navbar";
import Events from "./component/Events";
import EventCreation from "./component/EventCreation";
import Profile from "./component/Profile";
import FacultyProfile from "./component/FacultyProfile";
import UpdateEvent from "./component/updateEvent";
import HodDashboardTable from "./component/HodDashboardTable";
import EnrollStudent from "./component/FacultyStudentTable";

function App() {
  return (
    <>
      <Router>
        <Navbar></Navbar>
          <Routes>
            <Route path="/" element={< Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={< Register />} />
            <Route path="/admin" element={<AdminDashboard/>} />
            <Route path="/ticket" element={<Ticket/>} />
            <Route path="/reports" element={<Reports/>} />
            <Route path="/facultydashboard" element={<FacultyDashboard/>} />
            <Route path="/contact" element={<Contact/>} />
            <Route path="/about" element={<About/>} />
            <Route path="/events" element={<Events/>} />
            <Route path="/eventcreation" element={<EventCreation/>} />
            <Route path="/profile" element={<Profile/>} />
            <Route path="/facultyprofile" element={<FacultyProfile/>} />
            <Route path="/updateEvent" element={<UpdateEvent/>} />
            <Route path="/hoddashboardtable" element={<HodDashboardTable/>} />
            <Route path="/enrollStudent" element={<EnrollStudent/>} />
          </Routes>
      </Router>
    </>
  );
}

export default App;
