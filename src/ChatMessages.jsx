import React, { useEffect, useRef } from "react"; // Add these imports
import ChatMessage from "./ChatMessage";

const ChatMessages = ({ chatMessages }) => {
  // Use the hooks directly
  const chatMessagesRef = useRef(null);

  useEffect(() => {
    const containerElem = chatMessagesRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);

  // Guard Clause: Prevent crash if chatMessages is somehow undefined
  if (!chatMessages) return null;

  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((msg) => (
        <ChatMessage key={msg.id} message={msg.message} sender={msg.sender} />
      ))}
    </div>
  );
};

export default ChatMessages;
