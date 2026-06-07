"use client";

import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

import { Radar } from "react-chartjs-2";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function RadarChart({ player }: any) {
  if (!player) return null;

  const data = {
    labels: ["PAC", "SHO", "PAS", "DRI", "DEF", "PHY"],
    datasets: [
      {
        label: player.name,
        data: [
          player.pace,
          player.shooting,
          player.passing,
          player.dribbling,
          player.defending,
          player.physical,
        ],
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 2,
      },
    ],
  };

  return (
    <div style={{ width: 400, marginTop: 20 }}>
      <Radar data={data} />
    </div>
  );
}