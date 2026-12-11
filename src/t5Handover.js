/**
 * T5 單獨版：結構化 SBAR 交班摘要與家屬訊息草擬
 * 對應痛點：痛點 18（跨班與跨角色交接遺漏）、痛點 19（家屬聯繫與溝通紀錄）
 */

export const T5_DISCLAIMER =
  '本內容為 AI 草擬稿，涉及健康變化或受傷之訊息須由專業人員（社工/護理師）審閱確認後方可發送。';

const FAMILY_TEMPLATES = {
  routine: (caseId, detail) =>
    `您好，今日 ${caseId} 在機構作息與參與活動狀況穩定（${detail}），請家屬放心。`,
  dietary_note: (caseId, detail) =>
    `您好，機構已收到您針對 ${caseId} 的飲食／生活交代（${detail}），已同步轉知跨班照護團隊配合留意。`,
  minor_incident: (caseId, detail) =>
    `您好，今日照護團隊觀察到 ${caseId} 有輕微狀況（${detail}），已於第一時間協助處理與安撫，目前由護理人員持續觀察中，若有進一步變化將立即與您聯繫。`,
  activity_share: (caseId, detail) =>
    `您好，今日 ${caseId} 參與團體活動表現非常棒（${detail}），照護團隊特別與您分享這份喜悅！`
};

/**
 * 將當班雜亂交班紀錄過濾洗版後，整理為 SBAR 結構化交班摘要
 */
export function buildStandaloneSbar(shiftName, logs) {
  const validLogs = logs.filter((l) => !/^(收到|好的|OK|謝謝|\+1)$/i.test(l.text.trim()));
  const urgent = validLogs.filter((l) => l.priority === 'high');
  const normal = validLogs.filter((l) => l.priority !== 'high');

  return {
    shiftName,
    totalRaw: logs.length,
    filteredValid: validLogs.length,
    sbar: {
      S_Situation:
        urgent.length > 0
          ? `${shiftName} 共有 ${urgent.length} 項高優先交班事項：${urgent.map((u) => `${u.caseId}(${u.text})`).join('；')}。`
          : `${shiftName} 整體照護平順，無高風險突發事件。`,
      B_Background: `本班共彙整 ${validLogs.length} 筆有效交班資訊（過濾 ${logs.length - validLogs.length} 則純貼圖/洗版訊息）。`,
      A_Assessment:
        urgent.length > 0
          ? `需特別留意 ${urgent.map((u) => u.caseId).join('、')} 後續生命徵象與進食反應（僅供觀察提醒，不作醫療診斷）。`
          : '其餘長輩皆依常規作息進行。',
      R_Recommendation: [
        ...urgent.map((u) => `[優先追蹤] ${u.caseId}：${u.followUp || '接班後 1 小時內再次確認狀況'}`),
        ...normal.map((n) => `[常規提醒] ${n.caseId}：${n.text}`)
      ]
    },
    disclaimer: T5_DISCLAIMER
  };
}

/**
 * 依事件類型產出語氣一致的家屬訊息草稿
 */
export function draftFamilyMessage({ caseId, eventType = 'routine', detail }) {
  const builder = FAMILY_TEMPLATES[eventType] || FAMILY_TEMPLATES.routine;
  return {
    caseId,
    eventType,
    reviewStatus: 'DRAFT（待社工/護理師審閱確認，不得自動對外發送）',
    messageDraft: builder(caseId, detail),
    disclaimer: T5_DISCLAIMER
  };
}
