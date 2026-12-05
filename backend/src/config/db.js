import mongoose from "mongoose";
import dns from "node:dns";

// Use public DNS servers for MongoDB SRV lookups
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected successfully.");
    }catch(error){
        console.error("Failed to connect to database: ", error);
        process.exit(1);
    }
}

export default connectDB;