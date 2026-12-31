export interface Round {
  /** 每面場四個人：前兩個一隊、後兩個一隊（球員的索引） */
  matches: [number, number, number, number][];
  rest: number[];
}

/**
 * 雙打輪轉：先讓上場次數最少的人上，再從固定亂數的多種排法裡，
 * 挑搭檔和對手重複最少的一種。同樣的輸入永遠得到同樣的結果。
 */
export function doublesRotation(players: number, rounds: number, courts: number): Round[] {
  let seed = players * 1009 + courts * 101 + 7;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const played = Array<number>(players).fill(0);
  const lastRest = Array<number>(players).fill(-1);
  const partner = Array.from({ length: players }, () => Array<number>(players).fill(0));
  const against = Array.from({ length: players }, () => Array<number>(players).fill(0));
  const use = Math.min(courts, Math.floor(players / 4)) * 4;
  const out: Round[] = [];

  for (let r = 0; r < rounds; r++) {
    const order = Array.from({ length: players }, (_, i) => i)
      .sort((a, b) => played[a] - played[b] || lastRest[b] - lastRest[a] || a - b);
    const on = order.slice(0, use);
    const rest = order.slice(use).sort((a, b) => a - b);

    let best: number[] = on;
    let bestCost = Infinity;
    for (let t = 0; t < 400 && bestCost > 0; t++) {
      const p = [...on];
      for (let i = p.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [p[i], p[j]] = [p[j], p[i]];
      }
      let cost = 0;
      for (let i = 0; i < p.length; i += 4) {
        const [a, b, c, d] = p.slice(i, i + 4);
        cost += 6 * (partner[a][b] ** 2 + partner[c][d] ** 2);
        cost += against[a][c] ** 2 + against[a][d] ** 2 + against[b][c] ** 2 + against[b][d] ** 2;
      }
      if (cost < bestCost) { bestCost = cost; best = p; }
    }

    const matches: Round['matches'] = [];
    for (let i = 0; i < best.length; i += 4) {
      const [a, b, c, d] = best.slice(i, i + 4);
      matches.push([a, b, c, d]);
      partner[a][b]++; partner[b][a]++; partner[c][d]++; partner[d][c]++;
      for (const x of [a, b]) for (const y of [c, d]) { against[x][y]++; against[y][x]++; }
    }
    on.forEach((i) => { played[i]++; });
    rest.forEach((i) => { lastRest[i] = r; });
    out.push({ matches, rest });
  }
  return out;
}
