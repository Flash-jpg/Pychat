import React from "react";
import Message from "./Message";

const ChatWindow = ({ messages }) => {
  return (
    <div className="flex-1 overflow-y-auto p-2">
      {messages.map((msg, idx) => (
        <Message key={idx} sender={msg.sender} text={msg.text} />
      ))}
    </div>
  );
};

export default ChatWindow;
