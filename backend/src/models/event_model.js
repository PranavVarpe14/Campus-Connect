import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    department: { type: String, required: false },
    eventName: { type: String, required: true },
    description: { type: String, required: true },
    time: String,
    date: String,
    location: String,
    status: { type: String, default:"Upcoming" }, // Progress stored as a percentage
    coordinators: [
      {
          coordinator: { type: String, required: true }, // Explicitly storing as String
          task: { type: String, required: true },
          name: { type: String, required: true },
          progress: { type: Number, default:0 }
      }
  ],
  totalEnroll:[
      {
        type:mongoose.Schema.Types.ObjectId,
        ref:"students"
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("event", EventSchema);
