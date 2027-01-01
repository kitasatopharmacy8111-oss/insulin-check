// ===== インスリン照合アプリの設定 =====
// 書き換えるのは「" "」の中だけです。
window.APP_CONFIG = {
  // GASのウェブアプリURL（/exec で終わるもの）
  GAS_URL: "https://script.google.com/macros/s/AKfycbyaVma27sjoQKeHp_3VtXPfF0IC1S-GH0Q9SDBp9ivWMIw9YW9w280s4YW0jf8f0RXtIA/exec",

  // コード.gs の SHARED_SECRET と同じ文字にする
  SHARED_SECRET: "xyl-2026-secret",

  // 箱のコード（1から始まる14桁）
  BOX_GTIN: "14987428021011",

  // バイアル本体のコード（0から始まる14桁）
  VIAL_GTIN: "04987428000019"
};
