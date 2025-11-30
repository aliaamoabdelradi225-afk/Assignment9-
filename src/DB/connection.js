import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://aliaa:Aliaa2025@cluster0.41gzfcg.mongodb.net/sara7a_app",
      {
        serverSelectionTimeoutMS: 5000,
      }
    );

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("MongoDB connection failed!", error);
  }
};

export default connectDB;
