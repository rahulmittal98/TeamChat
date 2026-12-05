
import { useState, useEffect } from "react";
import "./ChatArea.css";

function ChatArea() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [error, setError] = useState("");
    const [isSending, setIsSending] = useState(false);

    // Fetch messages when ChatArea mounts
    useEffect(() => {
        async function fetchMessages() {
            try {
                const token = localStorage.getItem("token");

                if (!token) {
                    throw new Error(
                        "Authentication token not found. Please login again."
                    );
                }

                const response = await fetch(
                    "http://localhost:5000/api/messages",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Failed to fetch messages"
                    );
                }

                setMessages(
                    Array.isArray(result.data) ? result.data : []
                );

            } catch (error) {
                console.error("Error fetching messages:", error);
                setError(error.message);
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

            const token = localStorage.getItem("token");

            if (!token) {
                throw new Error(
                    "Authentication token not found. Please login again."
                );
            }

            const response = await fetch(
                "http://localhost:5000/api/messages",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        text: message.trim()
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Failed to send message"
                );
            }

            // Add the saved message returned by backend
            setMessages((prevMessages) => [
                ...prevMessages,
                result.data
            ]);

            // Clear input after successful sending
            setMessage("");

        } catch (error) {
            console.error("Error sending message:", error);
            setError(error.message);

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
