import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import messageRoutes from "./routes/messageRoutes.js";
import authRoutes from "./routes/authRoutes.js"

dotenv.config();

const app = express();

//Middleware

app.use(cors());
app.use(express.json());

//Test API

app.get("/", (req, res)=>{
    res.send("TeamChat backend is running!");
})

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TeamChat API is working!"
  });
});


app.use("/api/messages", messageRoutes);

app.use("/api/auth", authRoutes);


// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
