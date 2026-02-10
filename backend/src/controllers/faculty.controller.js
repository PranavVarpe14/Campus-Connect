import Faculty from "../models/faculty_model.js";
import bcrypt from "bcryptjs";
import { validationResult } from "express-validator";

export const registerFaculty = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { fullName, email, phone, department, uid, password } = req.body;
   console.log(req.body);
   
  try {
    let existingFaculty = await Faculty.findOne({ email });
    if (existingFaculty) return res.status(400).json({ msg: "Faculty already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

     await Faculty.create({ fullName, email, phone, department, uid, password: hashedPassword });

    res.status(201).json({ msg: "Faculty registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const loginFaculty = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Faculty.findOne({ email });
    if (!user) return res.status(400).json({ message: "Faculty not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    // const token = jwt.sign({ id: faculty._id }, "secretkey", { expiresIn: "1d" });

    res.json({ message: "Login successful" ,user});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFaculty = async (req, res) => {
  const {department} = req.body;
  try {
    const user = await Faculty.find({department:department});
    if (!user) return res.status(400).json({ message: "Faculty not found" });
    console.log(await Faculty.findById({_id:"67dac241ab5d9f3399b21c94"}));
    // const token = jwt.sign({ id: faculty._id }, "secretkey", { expiresIn: "1d" });

    res.json({ user});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
