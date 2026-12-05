import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        }, 
        email: {
            type: String,
            trequired: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true, 
            select: false
        },
        jobTitle: {
            type: String,
            trim: true,
            default: ""
        },
        team: {
            type: String,
            trim: true,
            default: ""
        },
        role: {
            type: String,
            enum: ["member", "manager", "admin"],
            default: "member"
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

export default User;