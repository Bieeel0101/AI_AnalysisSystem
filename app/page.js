"use client";
import { useState } from "react";
import MarketChart from "./components/MarketChart";
import Chatbot from "./components/ChatBot";

const coins = [
  { id: "bitcoin", name: "Bitcoin", network: "BTC" },
  { id: "ethereum", name: "Ethereum", network: "ERC-20" },
  { id: "solana", name: "Solana", network: "SOL" },
];

export default function Home() {
  const [coin, setCoin] = useState("bitcoin");

  return (
    <main className="min-h-screen bg-gray-950 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Crypto Market Dashboard</h1>

      {/* Seleção */}
      <div className="mb-6">
        <label className="mr-2">Selecionar moeda:</label>
        <select
          className="bg-gray-800 p-2 rounded"
          value={coin}
          onChange={(e) => setCoin(e.target.value)}
        >
          {coins.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.network})
            </option>
          ))}
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MarketChart coin={coin} />
        <Chatbot coin={coin} />
      </div>
    </main>
  );
}
