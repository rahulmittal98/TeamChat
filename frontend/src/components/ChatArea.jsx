
import { useState, useEffect } from "react";
import "./ChatArea.css";
import api from "../services/api";

function ChatArea() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [error, setError] = useState("");
    const [isSending, setIsSending] = useState(false);

    // Fetch messages when ChatArea mounts
    useEffect(() => {
        async function fetchMessages() {
            try {

                const response = await api.get("/api/messages");

                const result = response.data;

                setMessages(
                    Array.isArray(result.data) ? result.data : []
                );

            } catch (error) {
                console.error("Error fetching messages:", error);
                setError(error.response?.data?.message || error.message);
            }
        }

        fetchMessages();
    }, []);

    // Send a message
    async function handleSend() {
        if (message.trim() === "" || isSending) {
            return;
        }

        try {
            setError("");
            setIsSending(true);

            const response = await api.post("/api/messages",{
                        text: message.trim()
                    }
            );

            const result = response.data;

            // Add the saved message returned by backend
            setMessages((prevMessages) => [
                ...prevMessages,
                result.data
            ]);

            // Clear input after successful sending
            setMessage("");

        } catch (error) {
            console.error("Error sending message:", error);
            setError(error.response?.data?.message || error.message);

        } finally {
            setIsSending(false);
        }
    }

    // Send message using Enter
    function handleKeyDown(event) {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            handleSend();
        }
    }

    return (
        <div className="chat-area">

            {/* Chat Header */}
            <h2># general</h2>

            {/* Scrollable Message History */}
            <div className="messages-container">

                {messages.map((msg) => (
                    <div className="message" key={msg._id}>
                        <h4>{msg.sender}</h4>

                        <p>{msg.text}</p>

                        <small>
                            {new Date(msg.createdAt).toLocaleString(
                                "en-IN",
                                {
                                    dateStyle: "medium",
                                    timeStyle: "short"
                                }
                            )}
                        </small>
                    </div>
                ))}

                {messages.length === 0 && !error && (
                    <p className="empty-chat">
                        No messages yet. Start the conversation!
                    </p>
                )}

            </div>

            {/* Error appears outside composer */}
            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}

            {/* Fixed Message Composer */}
            <div className="message-input">

                <input
                    type="text"
                    placeholder="Message #general..."
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isSending}
                />

                <button
                    onClick={handleSend}
                    disabled={isSending || message.trim() === ""}
                >
                    {isSending ? "Sending..." : "Send"}
                </button>

            </div>

        </div>
    );
}

export default ChatArea;
