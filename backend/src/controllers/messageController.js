import Message from "../models/Message.js";

//Get All Messages

export const getMessages = async(req, res)=>{
    try{
        const messages = await Message.find().sort({createdAt: 1});

        res.status(200).json({
            success: true,
            count: messages.length,
            data: messages
        })
    }catch(error){
        console.error("Error fetching messages:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch messages",
        })
    }

}

//Post a new mwssage

export const createMessage = async(req, res)=>{
    try{
        const {text} = req.body ?? {};

        if(typeof text !== "string" || !text.trim()){
            
            return res.status(400).json({
                success: false, 
                message: "Message text is required."
            })

        }

        const newMessage = await Message.create({
            sender: req.user.name,
            text: text.trim()
        })
        res.status(201).json({
            success: true,
            message: "Message created successfully.",
            data: newMessage
        })
    }catch(error){
        console.error("Error creating message:", error);
        res.status(500).json({
            succcess: false,
            message: "Failed to create message."
        })
    }

}