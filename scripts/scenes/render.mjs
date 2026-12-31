// 重算站上的 3D 主視覺。模型和場景都在 repo 裡，改 scenes.js 後重跑就好。
//   node scripts/scenes/render.mjs still [id,id…]   各頁的主畫面，輸出 PNG
//   node scripts/scenes/render.mjs side             球路實驗室的側面球員（黑白底各一張，合成時去背）
//   node scripts/scenes/render.mjs rally d|m        首頁循環影片的 220 格（d 橫式、m 直式），每秒 30 格
// 輸出在 scripts/scenes/out/（不進版控），再自行轉成 webp／mp4 放進 public/scene/。
// 需要 playwright（專案沒有列為相依套件，請自行安裝）。
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const out = join(here, 'out');
mkdirSync(out, { recursive: true });

const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.glb': 'model/gltf-binary' };
const server = createServer((req, res) => {
  const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const file = p.startsWith('/three/') ? join(root, 'node_modules', p) : p.startsWith('/public/') ? join(root, p) : join(here, p);
  try {
    const body = readFileSync(file);
    res.writeHead(200, { 'content-type': TYPE[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/world.html`;

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const save = (name, dataUrl) => writeFileSync(join(out, name), Buffer.from(dataUrl.split(',')[1], 'base64'));
/** 開幾個分頁一起算，每頁做完一件再拿下一件 */
const pool = async (n, jobs, setup, run) => {
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, jobs.length) }, async () => {
      const page = await browser.newPage();
      page.on('pageerror', (e) => console.error(e.message));
      await page.goto(url);
      await page.waitForFunction('window.ready');
      await setup(page);
      while (i < jobs.length) await run(page, jobs[i++]);
    }),
  );
};
const still = async (page, scene) => {
  await page.evaluate((a) => window.still(a), { w: 2000, h: 760, ...scene });
  save(`${scene.id}.png`, await page.evaluate(() => document.querySelector('canvas').toDataURL('image/png')));
  console.log(scene.id);
};

const [mode, arg] = process.argv.slice(2);
if (mode === 'still') {
  const all = (0, eval)(readFileSync(join(here, 'scenes.js'), 'utf8'));
  await pool(3, arg ? all.filter((s) => arg.split(',').includes(s.id)) : all, () => {}, still);
} else if (mode === 'side') {
  const base = { w: 640, h: 640, sa: 0, cam: { p: [40, 1, 0], l: [0, 1, 0], fov: 3.15 } };
  const men = { hit: { who: 'man', clip: 'fh_drop', t: 2 / 3, ry: Math.PI }, wait: { who: 'woman', clip: 'ready_net', t: 0.2, ry: 0 } };
  const jobs = Object.entries(men).flatMap(([k, m]) => [['b', '#000000'], ['w', '#ffffff']].map(([c, world]) => ({ ...base, id: `side-${k}-${c}`, world, men: [m] })));
  await pool(2, jobs, () => {}, still);
} else if (mode === 'rally') {
  const view = {
    d: { w: 1760, h: 900, cam: { p: [-10.2, 1.25, 2.2], l: [0, 1.42, 0.12], fov: 21, off: [-0.03, 0] } },
    m: { w: 720, h: 1330, cam: { p: [-11.6, 2.2, 14.2], l: [0, 2.5, 0.1], fov: 25 } },
  }[arg ?? 'd'];
  const o = { world: '#2C7A57', court: '#1F5FAE', kitchen: '#7CC0E6', sun: [-7, 7.5, -6], lw: 1.2, ...view, men: [{ who: 'man', x: 0.35, z: 2.55, ry: Math.PI * 1.04 }, { who: 'woman', x: -0.15, z: -2.55, ry: 0.04 }] };
  const frames = process.argv[4] ? process.argv[4].split(',').map(Number) : [...Array(220).keys()];
  await pool(2, frames, (p) => p.evaluate((x) => window.rally(x), o), async (p, f) => save(`rally-${arg ?? 'd'}-${String(f).padStart(3, '0')}.jpg`, await p.evaluate((t) => window.frame(t), f / 30)));
} else {
  console.log('用法：render.mjs still [id,…] | side | rally d|m [格數,…]');
}
await browser.close();
server.close();
