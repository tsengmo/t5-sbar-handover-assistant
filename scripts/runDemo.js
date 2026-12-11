import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildStandaloneSbar, draftFamilyMessage } from '../src/t5Handover.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXPORT_DIR = path.resolve(__dirname, '../data/exports');
fs.mkdirSync(EXPORT_DIR, { recursive: true });

const shiftLogs = [
  { caseId: '全體', text: '收到', priority: 'noise' },
  { caseId: '全體', text: 'OK', priority: 'noise' },
  { caseId: 'Case_A01', text: '下午點心時間咳嗽兩聲，飲水改採小口慢飲', priority: 'high', followUp: '晚餐進食前再確認吞嚥與精神狀況' },
  { caseId: 'Case_B02', text: '家屬交代明天帶備用衣物', priority: 'normal' }
];

const sbarResult = buildStandaloneSbar('日班交小夜班', shiftLogs);
const familyDrafts = [
  draftFamilyMessage({ caseId: 'Case_A01', eventType: 'minor_incident', detail: '下午點心時輕微咳嗽，已調整為小口慢飲並持續觀察' }),
  draftFamilyMessage({ caseId: 'Case_B02', eventType: 'dietary_note', detail: '明日協助提醒家屬攜帶備用衣物' })
];

const outPath = path.join(EXPORT_DIR, '2026-12-09_T5交班SBAR與家屬訊息草稿.json');
fs.writeFileSync(outPath, JSON.stringify({ sbarResult, familyDrafts }, null, 2), 'utf8');

console.log('=== T5 單獨版：SBAR 交班摘要 ===');
console.log(sbarResult.sbar);
console.log('\n=== T5 家屬訊息草稿 ===');
familyDrafts.forEach((f) => console.log(`- [${f.caseId}] ${f.messageDraft}`));
console.log('\n✅ 已匯出至：', outPath);
