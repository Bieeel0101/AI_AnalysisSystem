"use client";
import { useState } from "react";
import axios from "axios";

export default function Chatbot({ coin }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  async function sendMessage() {
    if (!input) return;

    const userMsg = { role: "user", content: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    const res = await axios.post("/api/chat", {
      message: input,
      coin,
    });

    setMessages((m) => [
      ...m,
      userMsg,
      { role: "assistant", content: res.data.reply },
    ]);
  }

  return (
    <div className="bg-gray-900 p-4 rounded-xl flex flex-col">
      <h2 className="text-xl mb-2">AI Market Analyst</h2>

      <div className="flex-1 h-64 overflow-y-auto mb-2">
        {messages.map((m, i) => (
          <div key={i} className="mb-2">
            <strong>{m.role === "user" ? "Você" : "AI"}:</strong> {m.content}
          </div>
        ))}
      </div>

      <div className="flex">
        <input
          className="flex-1 p-2 bg-gray-800 rounded-l"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Pergunte sobre ${coin}`}
        />
        <button className="bg-green-600 px-4 rounded-r" onClick={sendMessage}>
          Enviar
        </button>
      </div>
    </div>
  );
}
