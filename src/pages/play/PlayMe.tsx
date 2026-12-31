import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PaddleAvatar from '../../components/play/PaddleAvatar';
import { Toast, type ToastMsg } from '../../components/play/Sheet';
import { LEVEL_OPTIONS, dayLabel, hm } from '../../components/play/playFormat';
import {
  claimPlayerCode, deleteMyData, fetchMe, getCachedMe, getToken, issuePlayerCode, updateMe,
  type GameSummary, type Level, type Me,
} from '../../utils/playApi';

type MyGame = GameSummary & { myStatus: string; isHost: boolean };

const isLineBrowser = () => typeof navigator !== 'undefined' && /\bLine\//i.test(navigator.userAgent);
const isStandalone = () => typeof window !== 'undefined' && (window.matchMedia?.('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true);

export default function PlayMe() {
  const [me, setMe] = useState<Me | null>(getCachedMe());
  const [stats, setStats] = useState<{ played: number; hosted: number } | null>(null);
  const [games, setGames] = useState<MyGame[] | null>(null);
  const [code, setCode] = useState<string | null>(null);
  const [claim, setClaim] = useState('');
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<ToastMsg | null>(null);
  const [nick, setNick] = useState(me?.nickname ?? '');
  const hasIdentity = !!getToken();

  useEffect(() => {
    if (!hasIdentity) return;
    fetchMe()
      .then((r) => {
        setMe(r.player);
        setNick(r.player.nickname);
        setStats(r.stats);
        setGames(r.games);
      })
      .catch((e: Error) => setToast({ title: '讀不到你的資料', sub: e.message }));
  }, [hasIdentity]);

  const save = async (patch: Partial<Pick<Me, 'nickname' | 'avatarSeed' | 'level'>>, done = '已更新') => {
    try {
      setMe(await updateMe(patch));
      setToast({ title: done });
    } catch (e) {
      setToast({ title: '沒有更新成功', sub: e instanceof Error ? e.message : '' });
    }
  };

  const doClaim = async () => {
    setBusy(true);
    try {
      const p = await claimPlayerCode(claim);
      setMe(p);
      setToast({ title: `歡迎回來，${p.nickname}`, sub: '紀錄已經轉到這支手機' });
      window.location.reload();
    } catch (e) {
      setToast({ title: '轉移失敗', sub: e instanceof Error ? e.message : '' });
    } finally {
      setBusy(false);
    }
  };

  if (!hasIdentity || !me) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto max-w-3xl px-4 pb-24 pt-6 md:pt-10">
          <Link to="/play/" className="text-[15px] font-bold text-deck">回揪團大廳</Link>
          <h1 className="mt-4 font-round text-[44px] leading-tight md:text-[60px]">我的團</h1>
          <p className="mt-2 text-neutral-600">你報名的團和你開的團都會列在這裡。現在還沒有：去大廳挑一團，第一次報名時取個暱稱就好，不用註冊。</p>
          <Link to="/play/" className="mt-5 inline-flex h-12 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-ball-dark">去挑一團</Link>
          <section className="mt-14 border-t-[3px] border-ink pt-5">
            <h2 className="mb-3 font-round text-[28px] leading-tight md:text-[36px]">換了手機？輸入球友碼</h2>
            <p className="mt-1 text-[15px] text-neutral-600">在舊手機的「我的團」頁最下面產生一組球友碼，輸入到這裡就能把紀錄轉過來。</p>
            <form onSubmit={(e) => { e.preventDefault(); if (claim.trim()) doClaim(); }} className="mt-3 flex gap-2">
              <label htmlFor="play-claim" className="sr-only">球友碼</label>
              <input id="play-claim" value={claim} onChange={(e) => setClaim(e.target.value)} placeholder="PK-XXXX-XXXX" autoCapitalize="characters" className="h-12 flex-1 rounded-full border-2 border-ink px-4 font-round tabular-nums text-base uppercase outline-none focus:border-ink" />
              <button type="submit" disabled={busy} className="h-12 rounded-full bg-ink px-4 font-bold text-white disabled:opacity-60">轉移</button>
            </form>
          </section>
        </div>
        <Toast msg={toast} onDone={() => setToast(null)} />
      </div>
    );
  }

  const saveHint = isStandalone()
    ? null
    : isLineBrowser()
      ? '你正在 LINE 裡瀏覽，資料只存在 LINE 裡。記下球友碼，或用瀏覽器開啟這頁再加到主畫面。'
      : 'iPhone 的 Safari 超過 7 天沒來，資料可能被清掉。把這頁加到主畫面（分享 → 加入主畫面）就不會。';

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto max-w-3xl space-y-12 px-4 pb-24 pt-6 md:pt-10">
        <Link to="/play/" className="text-[15px] font-bold text-deck">回揪團大廳</Link>

        <h1 className="mt-4 font-round text-[44px] leading-tight md:text-[60px]">我的團</h1>

        <section className="border-t-[3px] border-ink pt-5">
          <h2 className="mb-3 font-round text-[28px] leading-tight md:text-[36px]">即將開打</h2>
          {games === null ? (
            <div className="h-16" />
          ) : games.length ? (
            <ul>
              {games.map((g) => (
                <li key={g.id}>
                  <Link to={`/play/?g=${g.id}`} className="flex items-center gap-4 border-b border-neutral-300 py-4 hover:bg-kitchen-light">
                    <span className="w-14 text-center"><b className="block font-round tabular-nums text-[15px] font-bold">{hm(g.startsAt)}</b><small className="text-[15px] text-neutral-600">{dayLabel(g.startsAt)}</small></span>
                    <span className="min-w-0 flex-1"><b className="block truncate text-[15px]">{g.title}</b><small className="text-[15px] text-neutral-600">{g.court.name}</small></span>
                    <span className={`whitespace-nowrap rounded-full px-2 py-1 text-[15px] font-bold ${g.isHost ? 'bg-ink text-white' : g.myStatus === 'waitlist' ? 'bg-kitchen text-ink' : 'bg-kitchen-light text-deck'}`}>
                      {g.isHost ? '團主' : g.myStatus === 'waitlist' ? '候補中' : '已報名'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[15px] text-neutral-600">目前沒有即將開打的團。<Link to="/play/" className="font-bold text-deck underline">回大廳挑一團</Link>，或<Link to="/play/?new" className="font-bold text-deck underline">自己開一團</Link>。</p>
          )}
        </section>

        <section className="border-t-[3px] border-ink pt-5">
          <h2 className="mb-3 font-round text-[28px] leading-tight md:text-[36px]">我的球友名片 </h2>
          <div className="flex items-center gap-4">
            <div className="grid justify-items-center">
              <PaddleAvatar name={me.nickname} seed={me.avatarSeed} size={52} />
              <button type="button" onClick={() => save({ avatarSeed: me.avatarSeed + 1 }, '換好新頭像了')} className="mt-1 text-[15px] font-bold text-deck">換頭像</button>
            </div>
            <div className="flex-1">
              <label htmlFor="play-me-nick" className="text-[15px] font-bold text-neutral-600">暱稱</label>
              <div className="flex gap-2">
                <input id="play-me-nick" value={nick} maxLength={12} onChange={(e) => setNick(e.target.value)} className="h-10 min-w-0 flex-1 rounded-full border-2 border-ink px-3 text-base font-bold outline-none focus:border-ink" />
                {nick.trim() && nick.trim() !== me.nickname && <button type="button" onClick={() => save({ nickname: nick.trim() })} className="rounded-full bg-ink px-3 text-[15px] font-bold text-white">存</button>}
              </div>
            </div>
          </div>
          <p className="mb-1.5 mt-4 text-[15px] font-bold text-neutral-600">程度（只用來配對）</p>
          <div className="flex flex-wrap gap-1.5">
            {LEVEL_OPTIONS.map((o) => (
              <button key={o.value} type="button" aria-pressed={me.level === o.value} onClick={() => save({ level: o.value as Level })}
                className={`rounded-full border-[1.5px] px-3 py-2 text-[15px] font-bold ${me.level === o.value ? 'border-ink bg-ball font-bold text-ink' : 'border-transparent bg-neutral-100'}`}>{o.label}</button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="bg-kitchen-light p-5"><b className="block font-round tabular-nums text-[44px] leading-none">{stats?.played ?? '–'}</b><small className="text-[15px] text-neutral-600">打過的場次</small></div>
            <div className="bg-kitchen-light p-5"><b className="block font-round tabular-nums text-[44px] leading-none">{stats?.hosted ?? '–'}</b><small className="text-[15px] text-neutral-600">開過的團</small></div>
          </div>
          <small className="mt-3 block text-[15px] text-neutral-600">不用註冊，身分存在這支手機的瀏覽器裡。</small>
        </section>

        <section className="border-t-[3px] border-ink pt-5">
          <h2 className="mb-3 font-round text-[28px] leading-tight md:text-[36px]">保存身分，換手機也帶得走</h2>
          {saveHint && <p className="mt-1 border-l-[6px] border-rally pl-4 text-[17px] leading-relaxed">{saveHint}</p>}
          {code ? (
            <div className="mt-3 flex items-center gap-3 bg-ink p-5 text-white">
              <b className="flex-1 font-round tabular-nums text-2xl tracking-widest">{code}</b>
              <button type="button" onClick={() => navigator.clipboard?.writeText(code).then(() => setToast({ title: '已複製球友碼' }), () => undefined)} className="rounded-full bg-white/15 px-3 py-2 text-[15px] font-bold">複製</button>
            </div>
          ) : (
            <button type="button" onClick={async () => { try { setCode((await issuePlayerCode()).code); } catch (e) { setToast({ title: '產生失敗', sub: e instanceof Error ? e.message : '' }); } }}
              className="mt-3 h-11 w-full rounded-full bg-neutral-100 font-bold text-ink">產生球友碼</button>
          )}
          <p className="mt-2 text-[15px] text-neutral-600">在新手機打開「我的團」，輸入這組碼就能轉移。每組只能用一次，重新產生後舊的就失效。</p>
        </section>

        <details className="border-t-[3px] border-ink pt-5">
          <summary className="cursor-pointer font-bold text-ink">刪除我的資料</summary>
          <p className="mt-2 text-neutral-600">會清除暱稱、取消你之後的報名（空出的位子由候補遞補），你開的團也會取消。這個動作不能復原。</p>
          <button type="button" disabled={busy} onClick={async () => {
            if (!window.confirm('確定刪除？之後的報名和你開的團都會取消。')) return;
            setBusy(true);
            try { await deleteMyData(); window.location.href = '/play/'; } catch (e) { setToast({ title: '刪除失敗', sub: e instanceof Error ? e.message : '' }); setBusy(false); }
          }} className="mt-3 h-11 rounded-full bg-rally/20 px-4 font-bold text-rally-dark">刪除我的資料</button>
        </details>
      </div>
      <Toast msg={toast} onDone={() => setToast(null)} />
    </div>
  );
}
