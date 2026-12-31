/**
 * 把 build_athlete.py 做出來的球員整理成網站版（壓縮）和下載版（一般格式）。
 * 用法：node scripts/3d-assets/athletes.mjs <原始 glb 資料夾> <網站版輸出資料夾> <下載版輸出資料夾>
 */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { textureCompress, resample, meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp';
import { credit, plain } from './share.mjs';

const [src, out, dl] = process.argv.slice(2);
await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });

const load = async (who) => {
  const doc = await io.read(`${src}/${who}.glb`);
  Object.assign(doc.getRoot().getAsset(), credit('身體改自 Meta MHR（© Meta Platforms, Inc.，Apache License 2.0，見 LICENSE.txt）；頭髮、衣服、鞋子、球拍、貼圖、動作自製，沒有使用動作捕捉資料'));
  await doc.transform(resample({ tolerance: 0.0002 }));
  return doc;
};

await Promise.all(['man', 'woman'].map(async (who) => {
  const web = await load(who);
  await web.transform(textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 84 }), meshopt({ encoder: MeshoptEncoder, level: 'high' }));
  await io.write(`${out}/${who}.glb`, web);
  const doc = await load(who);
  await doc.transform(plain);
  await io.write(`${dl}/${who}.glb`, doc);
}));
