/**
 * 把 APP（匹克球硬邦幫）的球場模型整理成網站用的檔案：藏三顆寫著製作紀錄的小球、寫進出處，再壓縮。
 * 用法：node scripts/3d-assets/venues.mjs <APP 專案的 assets/venue> <網站版輸出資料夾> <下載版輸出資料夾> <garden_sign.py 畫的立牌.png>
 * 需要 @gltf-transform/core、extensions、functions、meshoptimizer、sharp（在別的資料夾裝好，用 NODE_PATH 或把這支檔案複製過去跑）
 */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { textureCompress, quantize, reorder, prune, dedup } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { credit, plain } from './share.mjs';

/** at：[x, z, 從多高往下找落點]，小球會放在那裡最高的表面上 */
const NOTES = {
  youth_park: [
    { at: [-2.66, -9.86, 2], title: '四面場是照空拍圖排的', text: '四面球場兩兩並排、中間夾一條紅色走道，位置都是對著國土測繪中心的空拍圖放的。青年公園的羽球場有兩區，我們做的是青年路 3 號入口旁邊這一區。' },
    { at: [5.15, 5.2, 1], title: '連排水溝蓋都做了', text: '長條的排水格柵、灰色燈柱、木頭長椅、修剪過的樹籬，都是看體育局的場地照片一樣一樣做出來的。' },
    { at: [-7.6, -4.4, 1], title: '留了三面給羽球', text: '這裡本來就是羽球和匹克球共用的場地，所以只有主場畫匹克球線，另外三面照樣是羽球線和羽球網。' },
  ],
  taichung_station: [
    { at: [-6.5, 3.9, 1.5], title: '這是 2026 年 8 月 29 日的車站', text: '亞洲菁英匹克球聯盟首站就在臺中車站二樓的廣場平台開打，六支隊伍、兩天賽程。椅子、低邊板、燈架都照比賽那兩天的照片擺。' },
    { at: [-6.9, -7.6, 1], title: '彩色欄板是重新畫的', text: '樓上那一排彩色欄板，位置和色帶照著照片放，圖案由我們自己重畫。' },
    { at: [7.4, 8.4, 1], title: '有些尺寸是估的', text: '棚架多高、門口離底線多遠，手邊沒有施工圖，是用標準球場的大小和照片比例推出來的。哪天量到了會再修。' },
  ],
  lukang_lujiang: [
    { at: [-4.75, -8.1, 1], title: '看了十五張照片', text: '縣府公告裡啟用那天的十五張原圖，我們逐張看完才開始動工。柱腳那圈藍色防撞墊也是看照片才知道的。' },
    { at: [5.4, 0.5, 0.6], title: '棚子底下排得下 17 面', text: '2026 年 11 月 21 日啟用，當天的聯賽有 101 隊報名。你站的這面以外，旁邊那 16 面也都擺出來了。' },
    { at: [-3.2, 12.6, 1], title: '籃球場的黃線也留著', text: '籃架、籃球場的黃線、場外的跑道和足球場，都在它們原本的位置。往上看，屋頂是一整片光電板。' },
  ],
  rosegarden: [
    { at: [9.2, 6.1, 1], title: '玫瑰花圃在這裡', text: '球場旁邊就是臺北玫瑰園。花崗岩邊框裡種了紅、粉、黃、白四種顏色。' },
    { at: [-11.4, -8, 2.6], title: '新生北路就在牆外', text: '矮牆、樹籬、紅磚人行道、馬路、高架橋，一層一層照街景的順序排。這輛車停在路邊很久了。' },
    { at: [5.3, -1.6, 1], title: '用膠帶貼出來的匹克球場', text: '三面羽球場頭尾相接，中間這一面用黃膠帶貼出匹克球線。跟羽球共用場地的時候，常常就是這樣開打的。' },
  ],
};

const [, , src, out, dl, sign] = process.argv;
await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });

const surface = (doc, x, z, from) => {
  let best = -Infinity;
  for (const node of doc.getRoot().listNodes()) {
    const m = node.getMesh();
    if (!m) continue;
    const M = node.getWorldMatrix();
    for (const p of m.listPrimitives()) {
      const pos = p.getAttribute('POSITION');
      const idx = p.getIndices();
      const v = (i) => {
        const a = pos.getElement(i, []);
        return [M[0] * a[0] + M[4] * a[1] + M[8] * a[2] + M[12], M[1] * a[0] + M[5] * a[1] + M[9] * a[2] + M[13], M[2] * a[0] + M[6] * a[1] + M[10] * a[2] + M[14]];
      };
      for (let i = 0; i < idx.getCount(); i += 3) {
        const [a, b, c] = [0, 1, 2].map((k) => v(idx.getScalar(i + k)));
        if (Math.min(a[0], b[0], c[0]) > x || Math.max(a[0], b[0], c[0]) < x || Math.min(a[2], b[2], c[2]) > z || Math.max(a[2], b[2], c[2]) < z) continue;
        const d = (b[2] - c[2]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[2] - c[2]);
        if (Math.abs(d) < 1e-9) continue;
        const u = ((b[2] - c[2]) * (x - c[0]) + (c[0] - b[0]) * (z - c[2])) / d;
        const w = ((c[2] - a[2]) * (x - c[0]) + (a[0] - c[0]) * (z - c[2])) / d;
        if (u < 0 || w < 0 || u + w > 1) continue;
        const y = u * a[1] + w * b[1] + (1 - u - w) * c[1];
        if (y <= from && y > best) best = y;
      }
    }
  }
  return best;
};

const R = 0.09;
const ball = (doc, mat) => {
  const P = [], I = [], N = 14, M = 10;
  for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2, b = (j / M) * Math.PI;
    P.push(Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b));
  }
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
    const a = j * (N + 1) + i, b = a + N + 1;
    I.push(a, a + 1, b, a + 1, b + 1, b);
  }
  const buf = doc.getRoot().listBuffers()[0];
  const nrm = doc.createAccessor().setType('VEC3').setArray(new Float32Array(P)).setBuffer(buf);
  const pos = doc.createAccessor().setType('VEC3').setArray(new Float32Array(P.map((v) => v * R))).setBuffer(buf);
  const idx = doc.createAccessor().setType('SCALAR').setArray(new Uint16Array(I)).setBuffer(buf);
  return doc.createMesh('note_ball').addPrimitive(doc.createPrimitive().setAttribute('POSITION', pos).setAttribute('NORMAL', nrm).setIndices(idx).setMaterial(mat));
};

/** 下載版附上場線和球網（網站是自己畫的）。顏色跟 src/components/court-tour/courts.ts 一致 */
const LOOK = {
  youth_park: { court: '#49775f', kitchen: '#49775f', line: '#ecebe0', kitchenLine: '#f2c230' },
  taichung_station: { court: '#39477e', kitchen: '#4a5a99', line: '#f2f2ef' },
  lukang_lujiang: { court: '#334b8d', kitchen: '#516438', line: '#f3f3e8' },
  rosegarden: { apron: ['#3f6f58', 4.548, 22.5], court: '#3f6f58', kitchen: '#3f6f58', line: '#f2c230' },
};
const addCourt = async (doc, scene, look) => {
  const buf = doc.getRoot().listBuffers()[0];
  const mats = {};
  const linear = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const paint = (h) => (mats[h] ??= doc.createMaterial(`court_${h.slice(1)}`).setBaseColorFactor([...linear(h), 1]).setRoughnessFactor(0.9).setMetallicFactor(0));
  const group = doc.createNode('pickleball_court');
  scene.addChild(group);
  const quad = (name, p, n, mat, uv) => {
    const acc = (type, arr) => doc.createAccessor().setType(type).setArray(arr).setBuffer(buf);
    const prim = doc.createPrimitive().setMaterial(mat).setIndices(acc('SCALAR', new Uint16Array([0, 1, 2, 0, 2, 3])))
      .setAttribute('POSITION', acc('VEC3', new Float32Array(p.flat()))).setAttribute('NORMAL', acc('VEC3', new Float32Array([n, n, n, n].flat())));
    if (uv) prim.setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(uv)));
    group.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
  };
  const flat = (name, w, l, x, z, y, h) => quad(name, [[x - w / 2, y, z + l / 2], [x + w / 2, y, z + l / 2], [x + w / 2, y, z - l / 2], [x - w / 2, y, z - l / 2]], [0, 1, 0], paint(h));
  const W = 6.096, L = 13.4112, K = 2.1336, T = 0.0508;
  if (look.apron) flat('apron', look.apron[1] * 2, look.apron[2] * 2, 0, 0, 0.012, look.apron[0]);
  flat('court', W, L, 0, 0, 0.018, look.court);
  flat('kitchen', W, K * 2, 0, 0, 0.023, look.kitchen);
  for (const s of [-1, 1]) {
    const n = s < 0 ? 'a' : 'b';
    flat(`sideline_${n}`, T, L, s * (W - T) / 2, 0, 0.029, look.line);
    flat(`baseline_${n}`, W, T, 0, s * (L - T) / 2, 0.029, look.line);
    flat(`kitchen_line_${n}`, W, T, 0, s * (K - T / 2), 0.03, look.kitchenLine ?? look.line);
    flat(`centerline_${n}`, T, L / 2 - K, 0, s * (L / 2 + K) / 2, 0.029, look.line);
  }
  const box = (name, x0, x1, y0, y1, d, h) => {
    const f = [[x0, x1, d], [x1, x0, -d]];
    f.forEach(([a, b, z], i) => quad(`${name}_${i}`, [[a, y0, z], [b, y0, z], [b, y1, z], [a, y1, z]], [0, 0, Math.sign(z)], paint(h)));
    [[x1, 1], [x0, -1]].forEach(([x, s], i) => quad(`${name}_${i + 2}`, [[x, y0, s * d], [x, y0, -s * d], [x, y1, -s * d], [x, y1, s * d]], [s, 0, 0], paint(h)));
    quad(`${name}_4`, [[x0, y1, d], [x1, y1, d], [x1, y1, -d], [x0, y1, -d]], [0, 1, 0], paint(h));
  };
  box('net_post_a', -3.38, -3.32, 0, 0.92, 0.03, '#1b2733');
  box('net_post_b', 3.32, 3.38, 0, 0.92, 0.03, '#1b2733');
  box('net_tape', -3.35, 3.35, 0.8425, 0.8975, 0.01, '#ffffff');
  const png = await sharp({ create: { width: 28, height: 28, channels: 4, background: { r: 12, g: 22, b: 32, alpha: 0 } } })
    .extend({ top: 2, bottom: 2, left: 2, right: 2, background: { r: 12, g: 22, b: 32, alpha: 1 } }).png().toBuffer();
  const net = doc.createMaterial('net_mesh').setBaseColorTexture(doc.createTexture('net_mesh').setImage(png).setMimeType('image/png')).setAlphaMode('BLEND').setDoubleSided(true).setRoughnessFactor(1).setMetallicFactor(0);
  quad('net_mesh', [[-3.35, 0.04, 0], [3.35, 0.04, 0], [3.35, 0.86, 0], [-3.35, 0.86, 0]], [0, 0, 1], net, [0, 20, 150, 20, 150, 0, 0, 0]);
};

const prepare = async (id, notes, download) => {
  const doc = await io.read(`${src}/${id}.glb`);
  const root = doc.getRoot();
  const people = root.listMaterials().some((m) => m.getName().startsWith('Ppl')) && !download;
  Object.assign(root.getAsset(), credit(`模型自製；地面與植物貼圖加工自 Poly Haven、ambientCG（CC0）${people ? '；路人改自 Quaternius 的人體模型（CC0）' : ''}`,
    { hint: '場邊藏了三顆小黃球（note_1～note_3），每一顆的 extras 裡都有一段製作紀錄' }));
  // 立牌換成用 Noto Sans TC（OFL）畫的版本，原本那張用的是系統字型
  root.listTextures().filter((t) => t.getName() === 'garden_sign').forEach((t) => t.setImage(readFileSync(sign)).setMimeType('image/png'));
  // 下載版不放路人：人體是別人的作品，不屬於我們能授權的範圍
  if (download) root.listMeshes().forEach((m) => m.listPrimitives().forEach((p) => p.getMaterial()?.getName().startsWith('Ppl') && p.dispose()));
  const scene = root.listScenes()[0];
  if (download) await addCourt(doc, scene, LOOK[id]);
  const mat = doc.createMaterial('note_ball').setBaseColorFactor([0.78, 0.86, 0.05, 1]).setRoughnessFactor(0.5).setMetallicFactor(0);
  const mesh = ball(doc, mat);
  notes.forEach((n, i) => {
    const [x, z, from] = n.at;
    const y = surface(doc, x, z, from);
    if (!Number.isFinite(y)) throw new Error(`${id} note_${i + 1} 找不到落點`);
    scene.addChild(doc.createNode(`note_${i + 1}`).setMesh(mesh).setTranslation([x, y + R, z]).setExtras({ title: n.title, text: n.text }));
  });
  return doc;
};

await Promise.all(Object.entries(NOTES).map(async ([id, notes]) => {
  const web = await prepare(id, notes, false);
  await web.transform(dedup(), textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 80 }), prune({ keepExtras: true }),
    // 場景有一公里寬，座標一量化就差好幾公分、地面會破圖，所以位置保留原精度，只壓其他的
    quantize({ pattern: /^(NORMAL|TANGENT|TEXCOORD|COLOR)/ }), reorder({ encoder: MeshoptEncoder }));
  web.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
  await io.write(`${out}/${id}.glb`, web);

  const doc = await prepare(id, notes, true);
  await doc.transform(dedup(), prune({ keepExtras: true }), plain);
  await io.write(`${dl}/${id}.glb`, doc);
}));
