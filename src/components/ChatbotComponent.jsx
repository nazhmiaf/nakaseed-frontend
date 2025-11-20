import React, { useState, useEffect, useRef } from "react";
import {
  Chat as ChatIcon,
  Close as CloseIcon,
  Send as SendIcon,
} from "@mui/icons-material";

const ChatbotComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Halo! 👋 Aku siap bantu kamu hari ini." },
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMessage = { from: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Oke noted! 👍 Ada yang lain?" },
      ]);
    }, 700);
  };

  // Auto-scroll ke bawah setiap ada pesan baru
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg 
          transition-all duration-300 transform hover:scale-110 active:scale-95`}
      >
        {isOpen ? <CloseIcon /> : <ChatIcon />}
      </button>

      {/* Chat Popup */}
      <div
        className={`absolute bottom-16 right-0 w-80 sm:w-96 transition-all duration-300 ease-in-out 
        transform origin-bottom-right ${
          isOpen
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-90 opacity-0 translate-y-5 pointer-events-none"
        }`}
      >
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-green-600 text-white p-4 flex justify-between items-center">
            <h3 className="font-semibold">Chat Bantuan</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:text-gray-200 transition"
            >
              <CloseIcon fontSize="small" />
            </button>
          </div>

          {/* Chat area */}
          <div className="flex flex-col h-96 bg-gradient-to-b from-white to-gray-50 p-3 overflow-y-auto hide-scrollbar">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex mb-2 transition-all duration-300 ${
                  msg.from === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-3 py-2 rounded-2xl max-w-[75%] shadow-sm ${
                    msg.from === "user"
                      ? "bg-green-600 text-white rounded-br-none animate-slideInRight"
                      : "bg-gray-100 border border-gray-200 text-gray-800 rounded-bl-none animate-slideInLeft"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Input area */}
          <div className="flex items-center border-t border-gray-200 bg-white p-3">
            <input
              type="text"
              className="flex-1 border border-gray-300 rounded-full px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-green-500 bg-gray-50 transition-all"
              placeholder="Ketik pesan..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="ml-2 bg-green-600 hover:bg-green-700 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
            >
              <SendIcon fontSize="small" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotComponent;
