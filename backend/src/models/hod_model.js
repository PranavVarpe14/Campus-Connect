import mongoose from "mongoose";

const HodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  department: { type: String, required: true },
  password: { type: String, required: true },
  event:[
     {
       type:mongoose.Schema.Types.ObjectId,
       ref:"events"
     }
   ]
}, { timestamps: true });

export default mongoose.model("hod", HodSchema);
