"use client";

import { getTacticalRole } from "@/lib/tactics";
import { generatePlayerAnalysis } from "@/lib/ai";
import RadarChart from "./RadarChart";
import { useState } from "react";
import { getPlayerByName } from "@/lib/player";

export default function PlayerSearch() {
  const [input, setInput] = useState("");
  const [player, setPlayer] = useState<any>(null);
  const analysis = player ? generatePlayerAnalysis(player) : null;
  const tactic = player ? getTacticalRole(player) : null;
  const handleSearch = () => {
    const result = getPlayerByName(input);
    setPlayer(result || null);
  };

  return (
    <div style={{ marginTop: 30 }}>
      <h2>🔍 Player Search</h2>

      <input
        placeholder="Enter player name..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: 10,
          marginRight: 10,
          borderRadius: 6,
          border: "1px solid #ccc",
        }}
      />

      <button onClick={handleSearch} style={{ padding: 10 }}>
        Search
      </button>

      {player && (
        <div style={{ marginTop: 20, padding: 20, border: "1px solid #ddd" }}>
          <h3>{player.name}</h3>
          <p>Club: {player.club}</p>
          <p>Overall: {player.overall}</p>
          <p>Pace: {player.pace}</p>
          <p>Shooting: {player.shooting}</p>
          <p>Passing: {player.passing}</p>
          <p>Dribbling: {player.dribbling}</p>
          <p>Defending: {player.defending}</p>
          <p>Physical: {player.physical}</p>

            <RadarChart player={player} />

                {/* AI Analysis */}
    {analysis && (
      <div style={{ marginTop: 20, padding: 10, border: "1px solid #ddd" }}>
        <h3>🧠 AI Analysis</h3>
        <p><b>EN:</b> {analysis.en}</p>
        <p><b>CN:</b> {analysis.cn}</p>
      </div>
    )}

    {/* Tactical Role */}
    {tactic && (
      <div style={{ marginTop: 20, padding: 10, border: "1px solid green" }}>
        <h3>⚽ Tactical Role</h3>
        <p><b>Role:</b> {tactic.role}</p>
        <p><b>Instruction:</b> {tactic.instruction}</p>
        <p><b>CN:</b> {tactic.cn}</p>
      </div>
    )}
        </div>
      )}
    </div>
  );
}