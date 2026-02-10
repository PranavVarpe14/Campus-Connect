import { useState ,useEffect } from "react"; 
import axios from "axios";
const FacultyRegister = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [uid, setUid] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const [departments,setDepartments] = useState([]);
  useEffect(() =>{
    getDept()
 },[])
 const getDept = async () => {
   const res =  await axios.get("http://localhost:4000/hod/getDepartment")
   setDepartments(res.data.dept);
 }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    const userData = {
      fullName,
      email,
      phone,
      password,
      department,
      uid 
    };
    console.log(department);
      const response = await axios.post("http://localhost:4000/faculty/register", userData);
      setMessage(response.data.message);
      alert(message);
  };

  return (
    < >
      <div className="bg-black bg-opacity-70 p-8 rounded-lg shadow-lg w-96 text-center">
        {message && <p className="text-yellow-400 mb-3">{message}</p>}

        <div>
          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Full Name</label>
            <input type="text" placeholder="Enter your full name" className="w-full p-2 bg-gray-800 text-white rounded"
              value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          </div>

          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Email</label>
            <input type="email" placeholder="Enter your email" className="w-full p-2 bg-gray-800 text-white rounded"
              value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Phone Number</label>
            <input type="text" placeholder="Enter your phone number" className="w-full p-2 bg-gray-800 text-white rounded"
              value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </div>


          {/* Department selection now available for both roles */}
          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Department</label>
            <div className="flex flex-wrap gap-2">
              {departments?.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  className={`p-2 rounded ${department === dept.department ? 'bg-yellow-500' : 'bg-gray-800'}`}
                  onClick={() => setDepartment(dept.department)}
                >
                  {dept.department}
                </button>
              ))}
            </div>
          </div>


            <div className="mb-3 text-left">
              <label className="block text-yellow-400">UID Number</label>
              <input type="text" placeholder="Enter UID Number" className="w-full p-2 bg-gray-800 text-white rounded"
                value={uid} onChange={(e) => setUid(e.target.value)} required />
            </div>

          <div className="mb-3 text-left">
            <label className="block text-yellow-400">Password</label>
            <input type="password" placeholder="Create a password" className="w-full p-2 bg-gray-800 text-white rounded"
              value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button type="button"  onClick={handleSubmit}  className="w-full p-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded">
            Register
          </button>
        </div>
      </div>
    </>
  );
};
export default FacultyRegister;