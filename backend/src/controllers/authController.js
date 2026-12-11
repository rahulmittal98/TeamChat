import User from "../models/User.js";
import bcrypt from "bcrypt";
import validator from "validator";
import jwt from "jsonwebtoken"

export const registerUser = async (req, res)=>{
    
    try{
        const {name, email, password, jobTitle, team} = req.body;

        if(typeof name !== "string" || !name.trim() || 
            typeof email !== "string" || !email.trim() || 
            typeof password !== "string" || !password.trim()){
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            })
        }

        if(!validator.isEmail(email.trim())){
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            })
        }

        if(password.length < 8){
            return res.status(400).json({
                success: false,
                message: "Password must be atleast 8 characters long"
            })
        }

        //Maximum bcrypt passowrd limit
        if(Buffer.byteLength(password, "utf-8")>72){
            return res.status(400).json({
                success: false,
                message: "Password must not exceed 72 bytes"
            })
        }

        if((jobTitle !== undefined && typeof jobTitle !== "string") ||
            (team !== undefined && typeof team !== "string")){
                return res.status(400).json({
                    success: false,
                    message: "Job Title and Team must be strings"
                })
            }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        })

        if(existingUser){
            return res.status(409).json({
                success: false,
                message: "User already exists with this email"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            jobTitle,
            team
        })

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                _id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                jobTitle: newUser.jobTitle,
                team: newUser.team,
                role: newUser.role
            }
        });

    }catch(error){
        if(error.code === 11000){
            console.error("Registration error:", error);
            return res.status(409).json({
                success:false,
                message: "User already exists with this email"
            })
        }
        return res.status(500).json({
            success: false,
            message: "Registration failed"
        })
    }
}

export const loginUser = async (req, res)=>{
    console.log("Login controller reached");
    try{
        const {email, password} = req.body ?? {};

        if((typeof email !== "string" || !email.trim()) ||
            (typeof password !== "string" || !password.trim())){
                return res.status(400).json({
                    success: false,
                    message: "Email and password are required"
                })
        }
        
        if(Buffer.byteLength(password, "utf-8") > 72){
            return res.status(400).json({
                success: false,
                message: "Password must not exceed 72 bytes"
            })

        }

        if (!validator.isEmail(email.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password")

        if(!user){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        const isPasswordMatch = await bcrypt.compare(
            password, 
            user.password
        )

        if(!isPasswordMatch){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        const token = jwt.sign(
            { userId: user._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        )

        

        return res.status(200).json({
            success: true,
            message: "User logged in successfully",
            token,
            data: {
                _id: user._id,
                name: user.name, 
                email: user.email,
                jobTitle: user.jobTitle,
                team: user.team,
                role: user.role
            }
        })

    }catch(error){
        console.error("Login error: ", error.message);
        return res.status(500).json({
            success: false,
            message: "Login failed"
        })
    }
}

export const getProfile = async (req, res)=>{
    try{
        return res.status(200).json({
            success: true, 
            data: {
                _id: req.user._id,
                name: req.user.name,
                email: req.user.email,
                jobTitle: req.user.jobTitle,
                team: req.user.team,
                role: req.user.role

            }
        })
    }catch(error){
        console.error("Profile error: ", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch user profile"
        })
    }
}