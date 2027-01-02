// 讓 Node 腳本直接讀 src/ 裡的 TypeScript，React 頁面和腳本才能共用同一份資料與邏輯。
const path = require('path');
const cache = new Map();

function loadTsModule(relPath) {
    if (cache.has(relPath)) return cache.get(relPath);
    const esbuild = require('esbuild');
    const out = esbuild.buildSync({
        entryPoints: [path.join(__dirname, '..', relPath)],
        bundle: true, write: false, format: 'cjs', platform: 'node',
        jsx: 'automatic', logLevel: 'silent',
    });
    const mod = { exports: {} };
    new Function('module', 'exports', 'require', out.outputFiles[0].text)(mod, mod.exports, require);
    cache.set(relPath, mod.exports);
    return mod.exports;
}

module.exports = { loadTsModule };
