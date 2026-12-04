
import * as mongoose from "mongoose"

const connectDB = async () => {
  try {
   //const conn = await mongoose.connect(process.env.MONGO_URI);
    const conn = await mongoose.connect(process.env.MONGODB_URI || "mongodb+srv://julesbotty333_db_user:e1TP60A9vngcRPJb@cluster0.f4q6rez.mongodb.net/?appName=Cluster0", {
     autoSelectFamily: false
   });

    //const conn = await mongoose.connect(process.env.MONGODB_URI_V, {
    // autoSelectFamily: false
   //});
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
