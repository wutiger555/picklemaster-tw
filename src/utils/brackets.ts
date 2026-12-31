export const BYE = null;
export type Slot = string | null | undefined; // null = 輪空，undefined = 還沒打出來
export interface Match { a: Slot; b: Slot; winner?: 0 | 1 }

/** 單淘汰：輪空分散給前面的籤位，不會出現兩個輪空碰頭；winners 的鍵是「輪-場」。 */
export function singleElimination(names: string[], winners: Record<string, 0 | 1>): Match[][] {
  if (names.length < 2) return [];
  let size = 2;
  while (size < names.length) size *= 2;
  const byes = size - names.length;
  let left = 0;
  const first: Match[] = Array.from({ length: size / 2 }, (_, i) => ({ a: names[left++], b: i < byes ? BYE : names[left++] }));

  const rounds: Match[][] = [];
  let current = first;
  for (let r = 0; ; r++) {
    current = current.map((m, i) => ({
      ...m,
      winner: m.b === BYE ? 0 : m.a !== undefined && m.b !== undefined ? winners[`${r}-${i}`] : undefined,
    }));
    rounds.push(current);
    if (current.length === 1) return rounds;
    const won = current.map((m) => (m.winner === undefined ? undefined : m.winner === 0 ? m.a : m.b));
    current = Array.from({ length: current.length / 2 }, (_, i) => ({ a: won[i * 2], b: won[i * 2 + 1] }));
  }
}

/** 循環賽（圓桌法），回傳每一輪的對戰（名單索引） */
export function roundRobin(count: number): [number, number][][] {
  const n = count + (count % 2);
  const ring = Array.from({ length: n }, (_, i) => i);
  return Array.from({ length: Math.max(0, n - 1) }, () => {
    const games: [number, number][] = [];
    for (let i = 0; i < n / 2; i++) if (ring[i] < count && ring[n - 1 - i] < count) games.push([ring[i], ring[n - 1 - i]]);
    ring.splice(1, 0, ring.pop()!);
    return games;
  });
}
