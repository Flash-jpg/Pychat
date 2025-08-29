import React, { useState } from "react";

const InputBox = ({ onSend }) => {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (text.trim() === "") return;
    onSend(text);
    setText("");
  };

  return (
    <div className="flex mt-2">
      <input
        className="flex-1 border rounded-lg px-2 py-1 mr-2"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
      />
      <button
        onClick={handleSend}
        className="bg-blue-500 text-white px-4 py-1 rounded-lg"
      >
        Send
      </button>
    </div>
  );
};

export default InputBox;
