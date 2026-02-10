import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  enrollmentNumber: { type: String, required: true, unique: true },
  department: { type: String, required: true},
  course: { type: String, required: true },
  classYear: { type: String, required: true },
  password: { type: String, required: true },
  event:[
    {
      type:mongoose.Schema.Types.ObjectId,
      ref:"events"
    }
  ]
}, { timestamps: true });

export default mongoose.model("Student", StudentSchema);
