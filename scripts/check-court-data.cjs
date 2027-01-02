#!/usr/bin/env node
// 球場資料檢查：npm run check:data。規則在 src/utils/courtDataCheck.ts，建置時也會跑同一份。
const fs = require('fs');
const path = require('path');
const { loadTsModule } = require('./load-ts.cjs');

const { courts } = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/data/courts.json'), 'utf-8'));
const { errors, warnings } = loadTsModule('src/utils/courtDataCheck.ts').checkCourtData(courts);
for (const w of warnings) console.log(`提醒　${w}`);
for (const e of errors) console.error(`錯誤　${e}`);
console.log(`${courts.length} 座球場：${errors.length} 個錯誤、${warnings.length} 個提醒`);
process.exitCode = errors.length ? 1 : 0;
