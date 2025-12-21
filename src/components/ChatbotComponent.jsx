import React, { useState, useEffect, useRef } from "react";
import {
  Chat as ChatIcon,
  Close as CloseIcon,
  Send as SendIcon,
} from "@mui/icons-material";
import axios from "axios";

const apiUrl = import.meta.env.VITE_API_CHATBOT_URL;

export default function ChatbotComponent() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Halo! 👋 Aku siap bantu kamu hari ini." },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const typeBotMessage = async (fullText) => {
    let currentText = "";
    for (let i = 0; i < fullText.length; i++) {
      currentText += fullText[i];
      await new Promise((r) => setTimeout(r, 20));
      setMessages((prev) => [...prev.slice(0, -1), { from: "bot", text: currentText }]);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const message = input;
    setMessages((prev) => [...prev, { from: "user", text: message }]);
    setInput("");

    setIsTyping(true);
    setMessages((prev) => [...prev, { from: "bot", text: "" }]);

    try {
      const res = await axios.post(`${apiUrl}/chat`, { message });
      setIsTyping(false);
      await typeBotMessage(res.data.text);
    } catch (err) {
      setIsTyping(false);
      setMessages((prev) => [...prev.slice(0, -1), { from: "bot", text: "⚠️ Server error. Coba lagi ya." }]);
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group bg-gradient-to-br from-green-500 to-emerald-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all"
      >
        {isOpen ? <CloseIcon /> : <ChatIcon />}
        <span className="absolute -top-10 right-0 opacity-0 group-hover:opacity-100 transition text-xs bg-black text-white px-2 py-1 rounded-lg">Chat AI</span>
      </button>

      {/* Chat Box */}
      <div
        className={`absolute bottom-20 right-0 w-80 sm:w-96 transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-95 pointer-events-none"
        }`}
      >
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white">
            <div>
              <h3 className="font-semibold text-lg">Chat Assistant</h3>
              <p className="text-xs opacity-90">Online • Fast Response</p>
            </div>
            <CloseIcon className="cursor-pointer hover:opacity-80" onClick={() => setIsOpen(false)} />
          </div>

          {/* Messages */}
          <div className="h-96 p-4 bg-gray-50 overflow-y-auto space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`px-4 py-2 max-w-[75%] text-sm rounded-2xl shadow-sm leading-relaxed ${
                    msg.from === "user"
                      ? "bg-green-600 text-white rounded-br-md"
                      : "bg-white border rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border px-4 py-2 rounded-2xl flex gap-2 shadow-sm">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150" />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300" />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t bg-white flex gap-2 items-center">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ketik pesan..."
              className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={handleSend}
              className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-full transition-all hover:scale-110"
            >
              <SendIcon fontSize="small" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
