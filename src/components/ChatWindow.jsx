import ChatbotComponent from "./ChatbotComponent"
import ChatButton from "./ChatButton"
import { useState } from "react";

const ChatWindow = () => {

  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div>
      <ChatbotComponent isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  )
}

export default ChatWindow