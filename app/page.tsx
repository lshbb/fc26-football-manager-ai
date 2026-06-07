import PlayerSearch from "@/components/PlayerSearch";
export default function Home() {
  return (
    <main style={{
      padding: "40px",
      fontFamily: "Arial",
      background: "linear-gradient(to right, #0f172a, #1e293b)",
      color: "white",
      minHeight: "100vh"
    }}>
      
      {/* Title */}
      <h1 style={{ fontSize: 42, fontWeight: "bold" }}>
        ⚽ FC26 Football Manager AI
      </h1>

      <p style={{ fontSize: 18, marginTop: 10, opacity: 0.8 }}>
        AI-Powered Tactical Analysis & Player Intelligence Platform
      </p>
<PlayerSearch />
      {/* Top Players */}
      <div style={{ marginTop: 40 }}>
        <h2>🔥 Top Players</h2>

        <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
          {["Haaland", "Mbappé", "Bellingham", "Vinícius Jr", "Rodri"].map((p) => (
            <div key={p} style={{
              padding: 15,
              border: "1px solid #334155",
              borderRadius: 10,
              background: "#0f172a"
            }}>
              {p}
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ marginTop: 50 }}>
        <h2>🧠 Features</h2>

        <ul style={{ lineHeight: 2 }}>
          <li>📊 Player Radar Analysis (FC26 Stats)</li>
          <li>🧠 AI Tactical Board (Guardiola Style)</li>
          <li>⚽ Squad Builder</li>
          <li>⚔️ Player Comparison System</li>
        </ul>
      </div>

      {/* Button Section */}
      <div style={{ marginTop: 50 }}>
        <button style={{
          padding: "12px 20px",
          marginRight: 10,
          background: "#2563eb",
          border: "none",
          color: "white",
          borderRadius: 8
        }}>
          Player Analysis
        </button>

        <button style={{
          padding: "12px 20px",
          background: "#16a34a",
          border: "none",
          color: "white",
          borderRadius: 8
        }}>
          Tactical Board
        </button>
      </div>

    </main>
  );
}