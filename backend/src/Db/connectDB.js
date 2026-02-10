import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/user"); 
     console.log('databasse connected');
  } catch (error) {
    throw error
  }
}
export {connectDB};