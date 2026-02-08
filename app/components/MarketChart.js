"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale);

export default function MarketChart({ coin }) {
  const [prices, setPrices] = useState([]);
  const [trend, setTrend] = useState("");

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(
        `https://api.coingecko.com/api/v3/coins/${coin}/market_chart`,
        { params: { vs_currency: "usd", days: 1 } },
      );

      const data = res.data.prices.map((p) => p[1]);
      setPrices(data);

      // tendência simples
      const first = data[0];
      const last = data[data.length - 1];

      if (last > first * 1.01) setTrend("Alta 📈");
      else if (last < first * 0.99) setTrend("Baixa 📉");
      else setTrend("Lateral ➖");
    }

    fetchData();
  }, [coin]);

  const chartData = {
    labels: prices.map((_, i) => i),
    datasets: [
      {
        data: prices,
        borderColor: "#22c55e",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="bg-gray-900 p-4 rounded-xl">
      <h2 className="text-xl mb-2">Gráfico (24h)</h2>
      <Line data={chartData} />
      <p className="mt-4 text-lg">
        Tendência atual: <strong>{trend}</strong>
      </p>
    </div>
  );
}
