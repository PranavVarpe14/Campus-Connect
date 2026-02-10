import React, { useEffect, useState } from "react";
import homeImg from './Homepage.jpg'
const Home = () => {
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const role = sessionStorage.getItem("userRole");
    setUserRole(role);
  }, []);

  const logout = () => {
    sessionStorage.clear();
    setUserRole(null);
  };

  return (
    <div className="min-h-screen bg-cover bg-center text-white text-center" style={{ backgroundImage: `url(${homeImg})` }}>
      <div className=" bg-black bg-opacity-60 p-8 rounded-lg w-3/4 mx-auto">
        <h1 className="text-3xl font-bold">Welcome To Campus Connect</h1>
        <p className="text-lg mt-2">"Your Campus, Your Events, One Platform!"</p>
      </div>
    </div>
  );
};

export default Home;
