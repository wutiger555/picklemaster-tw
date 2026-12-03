import { describe, expect, it } from 'vitest';
import { weekOf } from '../src/arcade';
import { api, newPlayer } from './helpers';

const win = (difficulty: string, me = 11, opp = 5, extra: Record<string, unknown> = {}) => ({
  mode: 'match',
  difficulty,
  venue: 'xinyi',
  scoreMe: me,
  scoreOpp: opp,
  durationMs: 5 * 60_000,
  ...extra,
});

describe('小遊戲：雲端存檔', () => {
  it('沒存過是空的；存了讀得回來；沒有身分擋掉；太大的存檔擋掉', async () => {
    const t = await newPlayer('存檔王');
    expect((await api('/api/arcade/profile', { token: t })).json).toEqual({ data: null, updatedAt: null });
    const data = { records: { wins: { rookie: 3 } }, tour: { stars: { cups: 2 } } };
    const put = await api('/api/arcade/profile', { method: 'PUT', token: t, body: { data } });
    expect(put.status).toBe(200);
    const got = await api('/api/arcade/profile', { token: t });
    expect(got.json.data).toEqual(data);
    expect(got.json.updatedAt).toBe(put.json.updatedAt);

    expect((await api('/api/arcade/profile')).status).toBe(401);
    expect((await api('/api/arcade/profile', { method: 'PUT', token: t, body: { data: [1, 2] } })).json.error.code).toBe('invalid_profile');
    expect((await api('/api/arcade/profile', { method: 'PUT', token: t, body: { data: { x: 'a'.repeat(20_000) } } })).json.error.code).toBe('profile_too_large');
  });
});

describe('小遊戲：比賽結果', () => {
  it('合理的比分記錄下來，贏球依難度給分', async () => {
    const t = await newPlayer();
    expect((await api('/api/arcade/results', { token: t, body: win('pro') })).json.points).toBe(4);
    expect((await api('/api/arcade/results', { token: t, body: win('rookie', 13, 11) })).json.points).toBe(1);
    expect((await api('/api/arcade/results', { token: t, body: win('club', 7, 11) })).json.points).toBe(0);
    expect((await api('/api/arcade/results', { token: t, body: { mode: 'dink', difficulty: 'club', venue: 'arena', rallies: 40, durationMs: 60_000 } })).status).toBe(201);
  });

  it('擋掉不合規則的比分、太短的時間、亂填的欄位、沒有身分', async () => {
    const t = await newPlayer();
    const post = (body: unknown, token = t) => api('/api/arcade/results', { token, body });
    expect((await post(win('pro', 11, 10))).json.error.code).toBe('implausible_result'); // 11 分要贏 2 分
    expect((await post(win('pro', 14, 3))).json.error.code).toBe('implausible_result'); // 超過 11 只能剛好贏 2（15:3 是 15 分週的合法比分）
    expect((await post(win('pro', 11, 0, { durationMs: 10_000 }))).json.error.code).toBe('implausible_result');
    expect((await post({ mode: 'dink', difficulty: 'club', venue: 'arena', rallies: 500, durationMs: 60_000 })).json.error.code).toBe('implausible_result');
    expect((await post(win('godlike'))).json.error.code).toBe('invalid_difficulty');
    expect((await post(win('pro', 11, 5, { venue: 'moon' }))).json.error.code).toBe('invalid_venue');
    expect((await post(win('pro'), '')).status).toBe(401);
  });

  it('同一個 IP 一小時最多 60 場', async () => {
    const t = await newPlayer();
    const ip = '10.99.0.1';
    for (let i = 0; i < 60; i++) expect((await api('/api/arcade/results', { token: t, ip, body: win('rookie') })).status).toBe(201);
    expect((await api('/api/arcade/results', { token: t, ip, body: win('rookie') })).status).toBe(429);
  });
});

describe('小遊戲：歷史排行榜', () => {
  it('依累計積分排名，顯示暱稱與自己的名次；高手榜與 Dink 榜各自計算', async () => {
    const [a, b, c] = await Promise.all([newPlayer('排行A'), newPlayer('排行B'), newPlayer('排行C')]);
    // A：贏高手 2 場＝8 分；B：贏球友 1 場＝2 分、Dink 120 拍；C：只輸球
    await api('/api/arcade/results', { token: a, body: win('pro') });
    await api('/api/arcade/results', { token: a, body: win('pro', 12, 10) });
    await api('/api/arcade/results', { token: b, body: win('club') });
    await api('/api/arcade/results', { token: b, body: { mode: 'dink', difficulty: 'club', venue: 'arena', rallies: 120, durationMs: 200_000 } });
    await api('/api/arcade/results', { token: c, body: win('pro', 3, 11) });

    const pts = await api('/api/arcade/leaderboard/points', { token: b });
    const names = pts.json.rows.map((r: { nickname: string }) => r.nickname);
    expect(names.indexOf('排行A')).toBeLessThan(names.indexOf('排行B'));
    expect(names).not.toContain('排行C'); // 沒得分不上榜
    expect(pts.json.me.value).toBe(2);
    expect(pts.json.rows.find((r: { isMe: boolean }) => r.isMe).nickname).toBe('排行B');
    expect(typeof pts.json.since).toBe('number');

    const pro = await api('/api/arcade/leaderboard/pro', { token: a });
    expect(pro.json.me).toMatchObject({ value: 2 });
    const dink = await api('/api/arcade/leaderboard/dink', { token: b });
    expect(dink.json.me.value).toBe(120);

    // 沒帶身分：看得到榜，沒有自己的名次，而且可以快取
    const anon = await api('/api/arcade/leaderboard/points');
    expect(anon.json.me).toBeNull();
    expect(anon.headers.get('Cache-Control')).toContain('max-age=60');
    expect((await api('/api/arcade/leaderboard/nope')).status).toBe(404);
  });

  it('刪除球友資料時，存檔與成績一併刪除、從排行榜消失', async () => {
    const t = await newPlayer('要刪掉的');
    await api('/api/arcade/results', { token: t, body: win('pro') });
    await api('/api/arcade/profile', { method: 'PUT', token: t, body: { data: { a: 1 } } });
    await api('/api/me', { method: 'DELETE', token: t });
    const board = await api('/api/arcade/leaderboard/points');
    expect(board.json.rows.map((r: { nickname: string }) => r.nickname)).not.toContain('要刪掉的');
  });

  it('週次從台北時間週一 00:00 開始', () => {
    // 2026-10-26 是週一；台北 00:00 ＝ UTC 前一天 16:00
    const monday = Date.UTC(2026, 9, 25, 16);
    expect(weekOf(monday)).toBe(monday);
    expect(weekOf(monday - 1)).toBe(monday - 7 * 24 * 3600_000);
    expect(weekOf(monday + 6 * 24 * 3600_000)).toBe(monday);
  });
});

describe('小遊戲：緊急開關', () => {
  it('ARCADE_MODE=off 時遊戲 API 一律回 503，揪團不受影響', async () => {
    const { env } = await import('cloudflare:workers');
    const t = await newPlayer();
    (env as unknown as { ARCADE_MODE: string }).ARCADE_MODE = 'off';
    try {
      const r = await api('/api/arcade/leaderboard/points');
      expect(r.status).toBe(503);
      expect(r.json.error.code).toBe('arcade_off');
      expect((await api('/api/arcade/results', { token: t, body: win('pro') })).status).toBe(503);
      expect((await api('/api/me', { token: t })).status).toBe(200);
    } finally {
      (env as unknown as { ARCADE_MODE: string }).ARCADE_MODE = 'on';
    }
  });
});

describe('小遊戲：每日挑戰、15 分週、生存賽', () => {
  it('每日挑戰達成給 3 分、沒達成不收；15 分比分合規；生存賽關數上榜', async () => {
    const t = await newPlayer('輪換王');
    const post = (body: Record<string, unknown>) => api('/api/arcade/results', { token: t, body });
    expect((await post({ ...win('club'), mode: 'daily' })).json.points).toBe(3);
    // 同一天第二次不算
    expect((await post({ ...win('club', 5, 11), mode: 'daily' })).json.error.code).toBe('daily_done');
    // 輸球也可以達成（連擊、完美擊球這類題目）
    const t2 = await newPlayer();
    expect((await api('/api/arcade/results', { token: t2, body: { ...win('club', 5, 11), mode: 'daily' } })).json.points).toBe(3);
    const t3 = await newPlayer();
    expect((await api('/api/arcade/results', { token: t3, body: { mode: 'daily', difficulty: 'club', venue: 'arena', rallies: 25, durationMs: 60_000 } })).json.points).toBe(3);
    expect((await post(win('pro', 15, 9, { durationMs: 8 * 60_000 }))).json.points).toBe(4);
    expect((await post(win('pro', 15, 14, { durationMs: 8 * 60_000 }))).json.error.code).toBe('implausible_result');
    expect((await post(win('pro', 16, 14, { durationMs: 8 * 60_000 }))).json.points).toBe(4);
    expect((await post({ mode: 'survival', difficulty: 'club', venue: 'arena', rallies: 6, durationMs: 6 * 60_000 })).json.points).toBe(6);
    expect((await post({ mode: 'survival', difficulty: 'club', venue: 'arena', rallies: 6, durationMs: 60_000 })).json.error.code).toBe('implausible_result');
    const board = await api('/api/arcade/leaderboard/survival', { token: t });
    expect(board.json.me.value).toBe(6);
  });
});

describe('小遊戲：球友卡與排行榜細節', () => {
  it('排行榜每一行帶累計數字；球友卡有分難度戰績、最愛、最近幾場；刪除後 404', async () => {
    const t = await newPlayer('卡片王');
    await api('/api/arcade/results', { token: t, body: win('pro', 11, 3, { longestRally: 23, character: 'p1', paddle: 'blaze' }) });
    await api('/api/arcade/results', { token: t, body: win('rookie', 11, 9, { longestRally: 9, character: 'p1', paddle: 'storm', venue: 'arena' }) });
    await api('/api/arcade/results', { token: t, body: win('club', 4, 11, { character: 'p2', paddle: 'blaze' }) });
    const board = await api('/api/arcade/leaderboard/points', { token: t });
    const me = board.json.rows.find((r: { isMe: boolean }) => r.isMe);
    expect(me).toMatchObject({ nickname: '卡片王', wins: 2, plays: 3, proWins: 1, points: 5, longestRally: 23 });
    expect(typeof me.id).toBe('string');
    const card = await api(`/api/arcade/players/${me.id}`);
    expect(card.json).toMatchObject({ id: me.id, rank: board.json.me.rank, nickname: '卡片王', wins: 2, plays: 3, proWins: 1, longestRally: 23 });
    expect(board.json.me.id).toBe(me.id);
    expect(card.json.byDifficulty.pro).toEqual({ wins: 1, plays: 1 });
    expect(card.json.favVenue.value).toBe('xinyi');
    expect(card.json.favCharacter.value).toBe('p1');
    expect(card.json.favPaddle.value).toBe('blaze');
    expect(card.json.recent).toHaveLength(3);
    expect(card.json.recent[0]).toMatchObject({ won: false, difficulty: 'club' });
    await api('/api/me', { method: 'DELETE', token: t });
    expect((await api(`/api/arcade/players/${me.id}`)).status).toBe(404);
  });
});

describe('小遊戲：職業與傳奇難度', () => {
  it('職業 6 分、傳奇 8 分，算進擊敗高手榜；球友卡記下贏過的最高難度', async () => {
    const t = await newPlayer('傳奇挑戰者');
    expect((await api('/api/arcade/results', { token: t, body: win('elite') })).json.points).toBe(6);
    expect((await api('/api/arcade/results', { token: t, body: win('legend') })).json.points).toBe(8);
    expect((await api('/api/arcade/results', { token: t, body: win('pro') })).json.points).toBe(4);
    const pro = await api('/api/arcade/leaderboard/pro', { token: t });
    expect(pro.json.me.value).toBe(3);
    const card = await api(`/api/arcade/players/${pro.json.me.id}`);
    expect(card.json).toMatchObject({ proWins: 3, bestBeaten: 5 });
    expect(card.json.byDifficulty.legend).toEqual({ wins: 1, plays: 1 });
  });
});
