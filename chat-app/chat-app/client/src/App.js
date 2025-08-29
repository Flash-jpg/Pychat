import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import ChatWindow from "./components/ChatWindow";
import InputBox from "./components/InputBox";

const socket = io("http://localhost:5000");

function App() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
  }, []);

  const sendMessage = (text) => {
    const msg = { sender: "User", text };
    socket.emit("sendMessage", msg);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-4 flex flex-col">
        <ChatWindow messages={messages} />
        <InputBox onSend={sendMessage} />
      </div>
    </div>
  );
}

export default App;
