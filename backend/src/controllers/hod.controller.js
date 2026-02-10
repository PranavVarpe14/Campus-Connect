import Hod from '../models/hod_model.js'
const addHod = async (req, res) => {
    console.log(req.body);

    try {
        const { hodName,
            hodEmail,
            hodPassword,
            selectedDept } = req.body;

        if (!hodName || !hodEmail || !hodPassword || !selectedDept) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newHod = await Hod.create({ name: hodName, email: hodEmail, password: hodPassword, department: selectedDept });

        res.status(201).json({ message: "HOD added successfully!", newHod });
    } catch (error) {
        console.error("Error adding HOD:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}


export const loginHod = async (req, res) => {
    try {
      const { email, password } = req.body;
  
      const user = await Hod.findOne({ email });
      if (!user) return res.status(400).json({ message: "Faculty not found" });
  
    //   const isMatch = await bcrypt.compare(password, user.password);
    //   if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });
  
      // const token = jwt.sign({ id: faculty._id }, "secretkey", { expiresIn: "1d" });
  
      res.json({ message: "Login successful" ,user});
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

const getDeparment = async (req, res) => {
    try {
  
      const dept = await Hod.find();
      if (!dept) return res.status(400).json({ message: "Faculty not found" });
      res.json({ message: "Login successful" ,dept});
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
export { addHod,getDeparment };