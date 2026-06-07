export function getTacticalRole(player: any) {
  if (!player) return null;

  if (player.pace > 90 && player.dribbling > 90) {
    return {
      role: "Winger / Inside Forward",
      instruction: "Stay wide, cut inside, attack space",
      cn: "边锋 / 内锋：拉边后内切，利用空间进攻"
    };
  }

  if (player.passing > 85 && player.defending > 80) {
    return {
      role: "Midfield Anchor",
      instruction: "Control tempo, hold position, recycle possession",
      cn: "中场支点：控制节奏，保持位置，组织传球"
    };
  }

  if (player.defending > 85) {
    return {
      role: "Defender",
      instruction: "Stay back, block space, win duels",
      cn: "后卫：保持防守位置，封堵空间，赢得对抗"
    };
  }

  return {
    role: "Balanced Player",
    instruction: "Support attack and defense",
    cn: "均衡型球员：攻防兼备"
  };
}