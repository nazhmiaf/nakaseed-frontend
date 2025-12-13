import React, { useState, useEffect, useRef } from "react";
import {
  Chat as ChatIcon,
  Close as CloseIcon,
  Send as SendIcon,
} from "@mui/icons-material";
import axios from "axios";

const apiUrl = import.meta.env.VITE_API_CHATBOT_URL;

const ChatbotComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Halo! 👋 Aku siap bantu kamu hari ini." },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Delay typing per character (typewriter effect)
  const typeBotMessage = async (fullText) => {
    let currentText = "";
    for (let i = 0; i < fullText.length; i++) {
      currentText += fullText[i];
      await new Promise((res) => setTimeout(res, 25)); // speed typing (lower = faster)
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { from: "bot", text: currentText },
      ]);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { from: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    const message = input;
    setInput("");

    // BOT LOADING STATE
    setIsTyping(true);
    setMessages((prev) => [...prev, { from: "bot", text: "" }]);

    try {
      const res = await axios.post(`${apiUrl}/chat`, { message });

      await new Promise((res) => setTimeout(res, 500)); // jeda sebelum AI membalas
      setIsTyping(false);

      await typeBotMessage(res.data.text);
    } catch (error) {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          from: "bot",
          text: "⚠️ Server error. Coba lagi ya.",
        },
      ]);
    }
  };

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-xl transition-all duration-300 hover:scale-110 backdrop-blur-md"
      >
        {isOpen ? <CloseIcon /> : <ChatIcon />}
      </button>

      {/* Popup Container */}
      <div
        className={`absolute bottom-16 right-0 w-80 sm:w-96 transition-all duration-300 origin-bottom-right ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-50 translate-y-10 pointer-events-none"
        }`}
      >
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-4 flex justify-between items-center shadow-md">
            <h3 className="font-semibold tracking-wide">Chat Assistant 🤖</h3>
            <CloseIcon
              onClick={() => setIsOpen(false)}
              className="cursor-pointer hover:text-gray-300 transition"
            />
          </div>

          {/* Chat Area */}
          <div className="flex flex-col h-96 bg-gray-50 p-4 overflow-y-auto space-y-2">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.from === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-2 rounded-2xl max-w-[75%] shadow-md transition-all duration-300 ${
                    msg.from === "user"
                      ? "bg-green-600 text-white rounded-br-none"
                      : "bg-white border rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Typing bubble */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-200 px-4 py-2 rounded-2xl rounded-bl-none flex gap-2 shadow">
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150" />
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300" />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="flex items-center border-t p-3 bg-white gap-2">
            <input
              type="text"
              className="flex-1 border rounded-full px-4 py-2 bg-gray-100 focus:ring-2 focus:ring-green-500 outline-none transition"
              placeholder="Tulis pesan..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all hover:scale-110"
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
