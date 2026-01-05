import ChatBot from "./chatBot.jsx";
import ChatMessages from "./ChatMessages.jsx";
import ChatMessage from "./ChatMessage.jsx";
import "./App.css";
import React from 'react'

function App() {
  const [chatMessages, setChatMessages] = React.useState([
    {
      message: "Hello ChatBot",
      sender: "user",
      id: "id1",
    },
    {
      message: "Hello ! How can I help You ?",
      sender: "robot",
      id: "id2",
    },
    {
      message: "Can you Get me Today's Date",
      sender: "user",
      id: "id3",
    },
    {
      message: "Today is December 16.",
      sender: "robot",
      id: "id4",
    },
    {
      message: "How about flip a coin",
      sender: "user",
      id: "id5",
    },
    {
      message: "Sure! You got tails.",
      sender: "robot",
      id: "id6",
    },
  ]);

  return (
    <>
      <div className="app-container">
        <ChatMessages chatMessages={chatMessages} />
        <ChatBot
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
        />
      </div>
    </>
  );
}

export default App;
