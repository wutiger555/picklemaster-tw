import { useEffect, useState } from 'react';
import { Sheet, Toast, type ToastMsg } from '../play/Sheet';
import ProfileSheet, { type Profile } from '../play/ProfileSheet';
import { COURT_TAGS, MAX_TAGS, TAG_GROUPS, conflictsOf, tagByKey } from '../../utils/courtTags';
import { deleteCourtReview, ensurePlayer, getCachedMe, getCourtReviews, putCourtReview, type CourtReviews as Data } from '../../utils/playApi';

const TONE = { good: 'bg-ball', heads_up: 'bg-rally' } as const;

function ago(ms: number) {
  const d = Math.floor((Date.now() - ms) / 86400_000);
  return d <= 0 ? '今天' : d === 1 ? '昨天' : d < 30 ? `${d} 天前` : `${Math.floor(d / 30)} 個月前`;
}

// 球場頁的「球友怎麼說」：只有標籤、沒有自由文字，統計近一年。
// 資料在瀏覽器端載入，預渲染頁不含這區（不做 aggregateRating 之類的結構化資料）。
export default function CourtReviews({ courtId, courtName }: { courtId: number; courtName: string }) {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [needProfile, setNeedProfile] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMsg | null>(null);

  useEffect(() => {
    let alive = true;
    getCourtReviews(courtId)
      .then((d) => alive && setData(d))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [courtId]);

  const startEdit = () => {
    setPicked(data?.mine ?? []);
    setError(null);
    setOpen(true);
  };

  const toggle = (key: string) =>
    setPicked((prev) => {
      if (prev.includes(key)) return prev.filter((k) => k !== key);
      const next = prev.filter((k) => !conflictsOf(key).includes(k));
      return next.length >= MAX_TAGS ? next : [...next, key];
    });

  const save = async (profile?: Profile) => {
    setBusy(true);
    setError(null);
    try {
      if (profile) await ensurePlayer(profile);
      const d = await putCourtReview(courtId, picked);
      setData(d);
      setOpen(false);
      setNeedProfile(false);
      setToast({ title: '謝謝你的評價！', sub: '其他球友來之前就能先知道這裡的狀況' });
    } catch (e) {
      setError(e instanceof Error ? e.message : '沒有送出成功');
    } finally {
      setBusy(false);
    }
  };

  const submit = () => {
    if (!picked.length) return setError('至少選一個標籤');
    if (getCachedMe()) save();
    else {
      setOpen(false);
      setNeedProfile(true);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      setData(await deleteCourtReview(courtId));
      setOpen(false);
      setToast({ title: '已刪除你的評價' });
    } catch (e) {
      setError(e instanceof Error ? e.message : '刪除失敗');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-labelledby="court-reviews">
      <h2 id="court-reviews" className="font-round text-[32px] leading-tight md:text-[44px]">
        球友怎麼說
      </h2>
      {/* 固定高度的佔位，避免載入完成時版面跳動 */}
      {data === null && !failed ? (
        <div className="mt-4 min-h-[104px]" aria-busy="true" />
      ) : failed ? (
        <p className="mt-4 min-h-[56px] text-[17px]">現在讀不到球友評價，等一下再試。</p>
      ) : data && data.total > 0 ? (
        <>
          <p className="mt-3 text-[17px]">
            近一年 {data.total} 位球友選的，數字是人數{data.updatedAt ? `，${ago(data.updatedAt)}更新` : ''}。
          </p>
          <ul className="mt-4 flex min-h-[56px] flex-wrap gap-2">
            {data.tags.map(({ tag, count }) => {
              const t = tagByKey.get(tag);
              return (
                t && (
                  <li key={tag} className={`flex h-12 items-center gap-2.5 rounded-full border-[3px] border-ink px-5 text-[17px] font-bold ${TONE[t.tone]}`}>
                    {t.label}
                    <span className="font-round text-xl tabular-nums">{count}</span>
                  </li>
                )
              );
            })}
          </ul>
        </>
      ) : (
        <p className="mt-4 min-h-[56px] max-w-[34em] text-[17px] leading-relaxed">還沒有人評過這裡。打過的話，選幾個標籤，幫下一個人先知道狀況。</p>
      )}

      {!failed && (
        <button type="button" onClick={startEdit} className="mt-5 h-12 rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
          {data?.mine ? '改我的評價' : '我打過，來評'}
        </button>
      )}

      <Sheet open={open} onClose={() => setOpen(false)} label="評這座球場">
        <h2 className="font-round text-[26px] leading-tight">{courtName}</h2>
        <p className="mb-5 mt-1 leading-relaxed">選符合你經驗的標籤，最多 {MAX_TAGS} 個。互相矛盾的標籤只能選一個。</p>
        {TAG_GROUPS.map((g) => (
          <fieldset key={g} className="mb-4">
            <legend className="mb-2 font-round text-lg">{g}</legend>
            <div className="flex flex-wrap gap-1.5">
              {COURT_TAGS.filter((t) => t.group === g).map((t) => {
                const on = picked.includes(t.key);
                return (
                  <button key={t.key} type="button" aria-pressed={on} onClick={() => toggle(t.key)}
                    className={`h-11 rounded-full border-2 border-ink px-4 font-bold ${on ? TONE[t.tone] : 'bg-white hover:bg-kitchen-light'}`}>
                    {t.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
        {error && <p className="mb-3 font-bold text-rally-dark" role="alert">{error}</p>}
        <button type="button" onClick={submit} disabled={busy}
          className="h-14 w-full rounded-full bg-ink text-lg font-bold text-white hover:bg-deck disabled:opacity-60">
          {busy ? '送出中…' : `送出（已選 ${picked.length}）`}
        </button>
        {data?.mine && (
          <button type="button" onClick={remove} disabled={busy} className="mt-2 h-12 w-full rounded-full font-bold text-rally-dark underline underline-offset-4">刪除我的評價</button>
        )}
      </Sheet>

      <ProfileSheet
        open={needProfile}
        onClose={() => setNeedProfile(false)}
        title="最後一步：取個暱稱"
        confirmLabel="送出評價"
        note="評價只會顯示標籤的人數，不會列出你的暱稱。"
        busy={busy}
        error={error}
        onConfirm={(p) => save(p)}
      />
      <Toast msg={toast} onDone={() => setToast(null)} />
    </section>
  );
}
