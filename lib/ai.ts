export function generatePlayerAnalysis(player: any) {
  if (!player) return null;

  const en = `${player.name} is a ${getStyle(player)} player with strong ${getStrength(player)} attributes.`;

  const cn = `${player.name}是一名${getStyleCN(player)}球员，${getStrengthCN(player)}能力突出。`;

  return { en, cn };
}

function getStyle(player: any) {
  if (player.pace > 90) return "fast attacking";
  if (player.defending > 85) return "defensive";
  return "balanced";
}

function getStyleCN(player: any) {
  if (player.pace > 90) return "速度型进攻";
  if (player.defending > 85) return "防守型";
  return "均衡型";
}

function getStrength(player: any) {
  if (player.pace > 90) return "pace and dribbling";
  if (player.defending > 85) return "defensive ability";
  return "all-round skills";
}

function getStrengthCN(player: any) {
  if (player.pace > 90) return "速度和盘带";
  if (player.defending > 85) return "防守能力";
  return "全面技术";
}