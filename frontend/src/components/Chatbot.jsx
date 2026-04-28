// export default function Chatbot() {
//   return (
//     <div className="chatbot">
//       <div className="chatbot-header">AI Assistant</div>
//       <div className="chatbot-body">
//         <p>Hello! How can I help?</p>
//       </div>
//       <input className="chatbot-input" placeholder="Type..." />
//     </div>
//   );
// }
import React, { useState } from "react";
import "../App.css";

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! How can I help you?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { text: input, sender: "user" },
      { text: "AI is processing...", sender: "bot" }
    ];

    setMessages(newMessages);
    setInput("");
  };

  return (
    <div>

      {/* 🤖 BUTTON */}
      <div className="chatbot-btn" onClick={() => setOpen(!open)}>
        🤖
      </div>

      {/* 💬 CHAT WINDOW */}
      {open && (
        <div className="chatbot-box">

          <div className="chat-header">
            AI Assistant
          </div>

          <div className="chat-body">
            {messages.map((msg, i) => (
              <div key={i} className={msg.sender === "user" ? "user-msg" : "bot-msg"}>
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={sendMessage}>Send</button>
          </div>

        </div>
      )}

    </div>
  );
};

export default Chatbot;