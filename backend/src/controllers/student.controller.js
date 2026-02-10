import Student from "../models/student_model.js";
import bcrypt from "bcryptjs";
import { validationResult } from "express-validator";

export const registerStudent = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { fullName, email, phone, enrollmentNumber, department, course, classYear, password } = req.body;
console.log(req.body);


  let existingStudent = await Student.findOne({ email });
  if (existingStudent) return res.status(400).json({ msg: "Student already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);

  // const student = new Student({
  //   fullName, email, phone, enrollmentNumber, department, course, classYear, password: hashedPassword
  // });
  // await student.save();

  const sd = await Student.create({
    fullName,
    email,
    phone,
    enrollmentNumber,
    department,
    course,
    classYear,
    password: hashedPassword
    }
  )
  console.log(fullName);
  res.status(201).json({ msg: "Student registered successfully" });
  // } catch (err) {
  //   res.status(500).json({ error: err.message });
  // }
};

export  const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);
    
    const user = await Student.findOne({ email });
    if (!user) return res.status(400).json({ message: "Student not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    // const token = jwt.sign({ id: student._id }, "secretkey", { expiresIn: "1d" });

    res.json({ message: "Login successful",user});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}