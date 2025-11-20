// import React from "react";
import ChatIcon from "@mui/icons-material/Chat";
import CloseIcon from "@mui/icons-material/Close";

const ChatButton = ({ isOpen, toggleChat }) => {
  return (
    <button
      onClick={toggleChat}
      className="fixed bottom-5 right-5 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 hover:cursor-pointer"
      aria-label="Chatbot toggle button"
    >
      {isOpen ? <CloseIcon fontSize="medium" /> : <ChatIcon fontSize="medium" />}
    </button>
  );
}
export default ChatButton;
