import React, { useState, useEffect } from "react";

const ChatBot = ({ chatMessages, setChatMessages }) => {
  const [inputText, setInputText] = useState("");
  const [isRobotTyping, setIsRobotTyping] = useState(false);

  // USE CASE: Effect to trigger robot response when the last message is from 'user'
  useEffect(() => {
    const lastMessage = chatMessages[chatMessages.length - 1];

    if (lastMessage?.sender === "user") {
      setIsRobotTyping(true);

      // We use an async IIFE or a separate function inside useEffect
      const getBotResponse = async () => {
        const response = await Chatbot.getResponseAsync(lastMessage.message);

        setChatMessages((prev) => [
          ...prev,
          { message: response, sender: "robot", id: crypto.randomUUID() },
        ]);
        setIsRobotTyping(false);
      };

      getBotResponse();
    }
  }, [chatMessages, setChatMessages]); // Runs whenever the message list updates

  const sendMessage = () => {
    if (!inputText.trim()) return; // Don't send empty messages

    setChatMessages([
      ...chatMessages,
      { message: inputText, sender: "user", id: crypto.randomUUID() },
    ]);
    setInputText("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") sendMessage();
    if (event.key === "Escape") setInputText("");
  };

  return (
    <div className="input-box">
      <input
        placeholder={
          isRobotTyping ? "Robot is thinking..." : "Send a Message..."
        }
        disabled={isRobotTyping}
        onChange={(e) => setInputText(e.target.value)}
        value={inputText}
        onKeyDown={handleKeyDown}
        className="chat-input"
      />
      <button
        onClick={sendMessage}
        className="send-button"
        disabled={isRobotTyping}
      >
        {isRobotTyping ? "..." : "Send"}
      </button>
    </div>
  );
};

export default ChatBot;