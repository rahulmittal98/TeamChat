import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const authenticate = async (req, res, next) =>{

    try{
        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                success: false,
                message: "Authorization token is required"
            })
        }

        const token = authHeader.split(" ")[1];

        if(!token){
            return res.status(401).json({
                success: false,
                message: "Authorization token is required"
            })
        }

        let decodedToken;

        try{
            decodedToken = jwt.verify(
                token,
                process.env.JWT_SECRET,
                {
                    algorithms: ["HS256"]
                }
            )
        }catch(error){
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            })
        }

        const user = await User.findById(decodedToken.userId);

        if(!user){
            return res.status(401).json({
                success: false,
                messaage: "User no longer exists"
            })
        }

        req.user = user;

        next();

    }catch(error){
        console.error("Authentication failed: ", error.message);
        return res.status(500).json({
            success: false,
            message: "Authentication failed"
        })
    }
}