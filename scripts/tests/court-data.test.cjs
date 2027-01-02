// npm test：球場資料的檢查規則，以及場地費、球敘、行政區三種頁面的計算。
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTsModule } = require('../load-ts.cjs');
const { courts: real } = require('../../public/data/courts.json');

const { checkCourtData } = loadTsModule('src/utils/courtDataCheck.ts');
const { feeView, feesOf, median } = loadTsModule('src/utils/courtFees.ts');
const { sessionBoard, timesText } = loadTsModule('src/utils/sessionBoard.ts');
const { districtView, getDistrictBySlug } = loadTsModule('src/utils/districtData.ts');

const court = (over = {}) => ({
    id: 9001, name: '測試球場', location: { address: '台北市內湖區測試路1號', lat: 25.08, lng: 121.58, city: '台北市', district: '內湖區' },
    type: 'indoor', fee: 'paid', price: '每小時離峰 NT$300／尖峰 NT$1,500', courts_count: 2, ownership: 'private', opening_hours: '06:00-22:00', last_updated: '2027-01-01', ...over,
});
/** 加進真實資料再檢查，只看跟測試球場有關的訊息 */
const problems = (over) => {
    const { errors, warnings } = checkCourtData([...real, court(over)]);
    return { errors: errors.filter((e) => e.includes('court-9001')), warnings: warnings.filter((w) => w.includes('court-9001')) };
};

test('現在的球場資料沒有錯誤', () => {
    assert.deepEqual(checkCourtData(real).errors, []);
});

test('場租和原文一致才通過，千分位逗號看得懂', () => {
    assert.deepEqual(problems({ hourly_rate: { min: 300, max: 1500 } }), { errors: [], warnings: [] });
    assert.equal(problems({ hourly_rate: { min: 280, max: 1500 } }).errors.length, 1);
    assert.equal(problems({ hourly_rate: { min: 1500, max: 300 } }).errors.length, 1);
    assert.deepEqual(problems({ price: '每 2 小時 NT$800', hourly_rate: { min: 400, note: '除以 2' } }).errors, []);
});

test('漏填場租會提醒，填 null 就不再提醒', () => {
    assert.equal(problems({}).warnings.length, 1);
    assert.equal(problems({ hourly_rate: null }).warnings.length, 0);
});

test('看不懂的球敘時段會報錯，不會默默消失', () => {
    assert.equal(problems({ hourly_rate: null, features: ['球敘時段：每週二、四 18:30~22:00'] }).errors.length, 0);
    assert.equal(problems({ hourly_rate: null, features: ['球敘時段：每週二 晚上七點到九點'] }).errors.length, 1);
});

test('暫停營業的球場不進場地費和球敘', () => {
    const c = court({ status: 'temporarily_closed', hourly_rate: { min: 300 }, features: ['球敘時段：每週二 19:00~21:00'] });
    assert.equal(feesOf([c]).length, 0);
    assert.equal(sessionBoard([c]).total, 0);
});

test('場租不會被當成每人球敘費，只寫開始時間的不顯示推估的結束時間', () => {
    const [row] = sessionBoard([court({ features: ['球敘時段：每週二 18:30 起'] })]).days[2];
    assert.equal(row.fee, undefined);
    assert.equal(timesText(row), '18:30 起');
});

test('中位數', () => {
    assert.equal(median([300, 100, 200]), 200);
    assert.equal(median([100, 200, 300, 400]), 250);
    assert.equal(median([]), undefined);
});

test('標題年份跟著資料走', () => {
    const next = [...real, court({ last_updated: '2031-02-03', hourly_rate: { min: 300, max: 1500 } })];
    assert.match(feeView(next).title, /2031/);
    assert.match(sessionBoard(next).title, /2031/);
    assert.match(districtView(getDistrictBySlug('taipei-neihu'), next).title, /2031/);
});
