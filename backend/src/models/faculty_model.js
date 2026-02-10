import mongoose from "mongoose";

const FacultySchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  department: { type: String, required: true },
  uid: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  event:[
      {
        type:mongoose.Schema.Types.ObjectId,
        ref:"events"
      }
    ]
}, { timestamps: true });

export default mongoose.model("Faculty", FacultySchema);
