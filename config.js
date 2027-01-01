// ===== インスリン照合アプリの設定 =====
// 書き換えるのは「" "」の中だけです。
window.APP_CONFIG = {
  // GASのウェブアプリURL（/exec で終わるもの）
  GAS_URL: "https://script.google.com/macros/s/AKfycbxzrOfz3-u8bDch5956en3L3hokRf7cFBuD3pJv32lY3Ll87cSfHteTGHKo5a1oYf5M/exec",

  // コード.gs の SHARED_SECRET と同じ文字にする
  SHARED_SECRET: "xyl-2026-secret",

  // 箱のコード（1から始まる14桁）
  BOX_GTIN: "14987428021011",

  // バイアル本体のコード（0から始まる14桁）
  // ★現物のラベルを見て入力してください。空のままだと、本体を読んでも「薬が違います」になります。
   VIAL_GTIN: "04987428000019"
};
