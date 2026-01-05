import React from "react";
// Import the images directly
import robotIcon from "./assets/robot.png";
import userIcon from "./assets/user.png";

const ChatMessage = ({ message, sender, isTyping }) => {
  return (
    <div
      className={sender === "user" ? "chat-message-user" : "chat-message-robot"}
    >
      {sender === "robot" && (
        <img
          src={robotIcon} // Use the imported variable
          alt="Robot"
          className="chat-message-profile"
        />
      )}

      <div className="chat-message-text">
        {isTyping ? (
          <div className="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        ) : (
          message
        )}
      </div>

      {sender === "user" && (
        <img
          src={userIcon} // Use the imported variable
          alt="User"
          className="chat-message-profile"
        />
      )}
    </div>
  );
};

export default ChatMessage;
