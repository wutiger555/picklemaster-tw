import { useState } from 'react';
import sizes from './sizes.json';

/** 模型下載區。zip 由 scripts/3d-assets/pack.py 產生，裡面附授權說明 */
const CREDIT = '「匹克球硬邦幫 Pickle Gang」3D 模型，Picklemaster TW（picklemastertw.com），CC BY 4.0';

const FILES: { id: keyof typeof sizes; name: string; desc: string }[] = [
  { id: 'youth_park', name: '青年公園', desc: '球場、場線、球網、3 則製作紀錄' },
  { id: 'taichung_station', name: '臺中車站', desc: '球場、場線、球網、3 則製作紀錄' },
  { id: 'lukang_lujiang', name: '鹿江光電球場', desc: '球場、場線、球網、3 則製作紀錄' },
  { id: 'rosegarden', name: '新生公園', desc: '球場、場線、球網、3 則製作紀錄' },
  { id: 'man', name: '男球員', desc: '骨架、4 種表情、24 個動作' },
  { id: 'woman', name: '女球員', desc: '骨架、4 種表情、24 個動作' },
];

const Downloads = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CREDIT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };
  return (
    <section id="download" className="scroll-mt-32 bg-kitchen">
      <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 className="font-round text-3xl md:text-4xl">把球場和球員帶回家</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed">
          做影片、做遊戲、上課都可以用，商業用途也行，只要註明出處。檔案是 GLB 格式，可以放進 Blender、Unity、Godot 這類 3D 軟體。小黃球和製作紀錄也藏在球場檔案裡。
        </p>
        <ul className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {FILES.map((f) => (
            <li key={f.id}>
              <a href={`/3d/download/pickle-gang-${f.id}.zip`} download className="group block" aria-label={`下載${f.name}，${sizes[f.id]} MB`}>
                <img src={`/3d/download/${f.id}.webp`} alt="" width={800} height={500} loading="lazy" className="aspect-[8/5] w-full rounded-2xl object-cover" />
                <span className="mt-3 flex items-center justify-between gap-3">
                  <span>
                    <span className="block font-round text-xl">{f.name}</span>
                    <span className="block text-[15px]">{f.desc}</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-ink px-4 py-2.5 font-bold text-white transition-colors group-hover:bg-ball group-hover:text-ink">下載 {sizes[f.id]} MB</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 rounded-2xl bg-white p-5 md:p-7">
          <h3 className="font-round text-xl">使用時請附上這一行</h3>
          <p className="mt-2 select-all break-words leading-relaxed">{CREDIT}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button type="button" onClick={copy} className="h-11 rounded-full bg-ink px-5 font-bold text-white hover:bg-deck">
              <span aria-live="polite">{copied ? '已複製' : '複製這一行'}</span>
            </button>
            <a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hant" target="_blank" rel="noopener noreferrer license" className="font-bold underline underline-offset-4">
              CC BY 4.0 是什麼
            </a>
            <a href="/3d/LICENSE.txt" target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">
              完整授權說明
            </a>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-700">
            球員的身體改自 Meta 的開源人體模型 MHR，那部分照原本的 Apache 2.0 授權。名稱、標誌和場館名稱不包含商標授權。
          </p>
        </div>
      </div>
    </section>
  );
};

export default Downloads;
