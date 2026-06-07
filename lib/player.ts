import players from "@/data/players.json";

export function getPlayerByName(name: string) {
  return players.find((p) =>
    p.name.toLowerCase().includes(name.toLowerCase())
  );
}

export function getAllPlayers() {
  return players;
}