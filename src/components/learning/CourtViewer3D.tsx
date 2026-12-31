import { lazy, Suspense, useState } from 'react';
import RuleList, { type Rule } from '../common/RuleList';
import type { RuleView } from './RuleScene';

const RuleScene = lazy(() => import('./RuleScene'));

const VIEWS: { id: string; name: string; title: string; rules: Rule[]; view: RuleView }[] = [
  {
    id: 'size',
    name: '球場多大',
    title: '跟羽球雙打場一樣大',
    rules: [
      { text: '單打、雙打用同一面場，尺寸不變' },
      { text: '球網兩端 91 公分，中間低 5 公分' },
      { ok: true, text: '對打時，球壓到任何一條線都算界內' },
      { text: '線寬 5 公分，顏色要跟地面對比明顯' },
    ],
    view: {
      from: [11.5, 10, 13], look: [0.3, 0, 1.2],
      players: [{ who: 'man', clip: 'ready_net', at: [1.5, 2.6] }, { who: 'woman', clip: 'ready_net', at: [-1.5, 2.6] }, { who: 'man', clip: 'ready_net', at: [-1.5, -2.6] }, { who: 'woman', clip: 'ready_net', at: [1.5, -2.6] }],
      rulers: [[[3.6, -6.7], [3.6, 6.7]], [[-3.05, 7.3], [3.05, 7.3]]],
      labels: [{ at: [3.6, 0.1, 0.6], text: '長 13.41 公尺', hot: true }, { at: [0.4, 0.1, 7.3], text: '寬 6.10 公尺', hot: true }],
    },
  },
  {
    id: 'kitchen',
    name: '廚房',
    title: '廚房裡不能截擊',
    rules: [
      { ok: false, text: '踩到廚房線或裡面，球沒落地就打' },
      { ok: false, text: '在外面截擊完，人、球拍或衣物被慣性帶進去' },
      { ok: false, text: '從廚房裡跳起來，在空中截擊' },
      { ok: true, text: '球落地彈起來之後，隨時可以進去打' },
      { text: '進去過，要兩腳都回到線外站好，才能再截擊' },
    ],
    view: {
      from: [6.4, 3.4, 7.4], look: [0.7, 0.4, 1.1],
      players: [{ who: 'man', clip: 'fh_volley', at: [0.9, 2.62], loop: true }, { who: 'woman', clip: 'ready_net', at: [-1.4, 2.62] }],
      zones: [[0, 1.067, 6.096, 2.134], [0, -1.067, 6.096, 2.134]],
      rulers: [[[3.4, 0.05], [3.4, 2.134]]],
      labels: [{ at: [3.4, 0.1, 1.07], text: '2.13 公尺' }],
    },
  },
  {
    id: 'serve',
    name: '發球站位',
    title: '站右邊，發對角',
    rules: [
      { text: '自己的分數是偶數站右邊，奇數站左邊' },
      { ok: true, text: '擊球時至少一腳著地，兩腳都在底線後面' },
      { ok: false, text: '擊球時踩到底線、場內，或超出邊線和中線的延伸線' },
      { ok: false, text: '落在廚房，或壓到廚房線' },
      { text: '先讓球落地再打的發球，不限制揮拍方向和擊球高度' },
    ],
    view: {
      from: [5.4, 4.6, 14.5], look: [-0.3, 0.2, 0.2],
      players: [{ who: 'man', clip: 'serve_volley', at: [1.5, 7.05], loop: true }, { who: 'woman', clip: 'ready_base', at: [-1.5, -7.5] }],
      zones: [[-1.524, -4.42, 3.048, 4.572]],
      labels: [{ at: [-1.5, 0.1, -4.4], text: '發到這一格', hot: true }],
    },
  },
  {
    id: 'net',
    name: '網前站位',
    title: '兩個人一起站上廚房線',
    rules: [
      { ok: true, text: '站在廚房線後面一點點，膝蓋微彎，球拍舉在胸前' },
      { ok: true, text: '兩個人左右各守一半，中間大約隔 2 公尺多' },
      { ok: false, text: '一個在網前、一個留在後場，中間會空一大塊' },
      { text: '搭檔往哪邊移，你也跟著往哪邊移' },
    ],
    view: {
      from: [0.6, 3.4, 9.6], look: [0, 0.55, 0],
      players: [{ who: 'man', clip: 'ready_net', at: [1.2, 2.55] }, { who: 'woman', clip: 'ready_net', at: [-1.2, 2.55] }, { who: 'woman', clip: 'ready_net', at: [1.4, -2.55] }, { who: 'man', clip: 'ready_net', at: [-1.4, -2.55] }],
      rulers: [[[-1.2, 3.3], [1.2, 3.3]]],
      labels: [{ at: [0, 0.1, 3.3], text: '隔 2 公尺多', hot: true }],
    },
  },
];

const CourtViewer3D = () => {
  const [id, setId] = useState('size');
  const v = VIEWS.find((x) => x.id === id)!;
  return (
    <div className="grid gap-7 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
      <div>
        <div className="relative aspect-[4/3.4] overflow-hidden bg-turf md:aspect-[16/10]" role="img" aria-label={`3D 球場：${v.title}`}>
          <Suspense fallback={null}><RuleScene view={v.view} /></Suspense>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="選一個畫面">
          {VIEWS.map((x) => (
            <button key={x.id} type="button" aria-pressed={id === x.id} onClick={() => setId(x.id)} className={`h-11 rounded-full px-4 text-[17px] font-bold ${id === x.id ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}>{x.name}</button>
          ))}
          <span className="text-[15px] md:ml-auto">拖曳可以轉著看</span>
        </div>
      </div>
      <div aria-live="polite">
        <h2 className="font-round text-[28px] leading-tight">{v.title}</h2>
        <RuleList rules={v.rules} className="mt-5" />
        <p className="mt-6 text-[15px]">資料來源：USA Pickleball Official Rulebook。</p>
      </div>
    </div>
  );
};

export default CourtViewer3D;
