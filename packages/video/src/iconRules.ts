export const ICON_NAMES = [
  "phone",
  "mail",
  "message",
  "computer",
  "smartphone",
  "warning",
  "police",
  "bank",
  "money",
  "card",
  "key",
  "lock",
  "link",
  "people",
  "app",
  "qr",
  "stop",
  "check",
  "search",
  "bell",
  "shield",
] as const;

export type IconName = (typeof ICON_NAMES)[number];

/** Checked in order: the first rule whose words appear in the text picks the icon. */
const ICON_RULES: readonly (readonly [IconName, readonly string[]])[] = [
  [
    "stop",
    [
      "止める",
      "止めて",
      "しない",
      "入れない",
      "教えない",
      "かけない",
      "開かない",
      "やめ",
      "切る",
      "切り離す",
      "閉じる",
    ],
  ],
  ["police", ["警察", "逮捕", "取調べ"]],
  ["bank", ["銀行", "口座", "振込", "送金"]],
  ["card", ["カード", "決済", "請求", "支払い", "明細"]],
  ["money", ["お金", "返金", "料金", "円"]],
  ["warning", ["ウイルス", "警告", "感染", "被害", "漏れ", "漏えい", "乗っ取"]],
  ["key", ["パスワード", "パスキー", "マスターパスワード"]],
  ["lock", ["多要素", "認証", "確認コード", "ログイン"]],
  ["qr", ["QR"]],
  ["link", ["リンク", "URL", "ドメイン", "アドレス"]],
  ["message", ["SMS", "ショートメッセージ", "チャット", "メッセージ", "SNS"]],
  ["mail", ["メール", "添付"]],
  ["phone", ["電話", "番号", "着信", "通話"]],
  ["app", ["アプリ", "ソフト", "インストール"]],
  ["computer", ["パソコン", "ブラウザ", "画面", "ページ", "サイト"]],
  ["smartphone", ["スマホ", "端末", "携帯"]],
  ["people", ["家族", "息子", "娘", "友達", "知り合い", "会社", "窓口", "相談", "店員"]],
  ["bell", ["通知", "知らせ", "届く", "届いた"]],
  ["search", ["確かめ", "確認", "見分け", "調べ", "見る", "見て"]],
  ["check", ["公式", "ブックマーク", "設定", "変える", "残す"]],
];

const matchedIcon = (text: string): IconName | undefined =>
  ICON_RULES.find(([, words]) => words.some((word) => text.includes(word)))?.[0];

/** The icon that best pictures slide text: the first text with a matching word wins; "shield" when none match. */
export const iconFor = (...texts: string[]): IconName =>
  texts.reduce<IconName | undefined>((found, text) => found ?? matchedIcon(text), undefined) ?? "shield";
