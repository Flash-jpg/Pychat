import React from "react";

const Message = ({ sender, text }) => {
  return (
    <div className="mb-2">
      <span className="font-bold">{sender}: </span>
      <span>{text}</span>
    </div>
  );
};

export default Message;
