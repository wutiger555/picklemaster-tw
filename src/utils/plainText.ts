/** 資料檔裡的說明文字帶著 emoji 與長破折號，畫面上改用一般標點 */
export const plainText = (s: string) =>
  s
    .replace(/[\p{Extended_Pictographic}\uFE0F]\s*/gu, '')
    .replace(/\s*——\s*/g, '，')
    .replace(/・/g, '，')
    .trim();
