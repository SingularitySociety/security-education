import type { CourseLanguage } from "@security-education/course";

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

const ENGLISH_ICON_WORDS: Partial<Record<IconName, readonly string[]>> = {
  stop: ["stop", "hang up", "don't", "do not", "never", "close", "delete", "block"],
  police: ["police", "arrest", "warrant", "sheriff", "deputy", "FBI", "jury duty"],
  bank: ["bank", "account", "wire", "transfer", "Zelle"],
  card: ["card", "payment", "charge", "bill", "billing", "statement"],
  money: ["money", "refund", "fee", "dollar", "cash", "crypto", "bitcoin", "$"],
  warning: ["virus", "warning", "infected", "damage", "leak", "leaked", "hacked", "takeover", "alert"],
  key: ["password", "passkey"],
  lock: ["two-factor", "2FA", "verification code", "one-time code", "sign in", "log in", "login"],
  qr: ["QR"],
  link: ["link", "URL", "domain", "web address"],
  message: ["text", "SMS", "message", "chat", "social media"],
  mail: ["email", "attachment"],
  phone: ["phone", "call", "caller", "number"],
  app: ["app", "software", "install", "download"],
  computer: ["computer", "browser", "screen", "page", "site", "website", "pop-up"],
  smartphone: ["smartphone", "cell phone", "mobile"],
  people: ["family", "son", "daughter", "friend", "coworker", "company", "help desk", "staff", "neighbor"],
  bell: ["notification", "notice", "arrive", "arrived"],
  search: ["check", "verify", "confirm", "look", "spot"],
  check: ["official", "bookmark", "settings", "change", "save", "keep"],
};

const escapeRegExp = (word: string): string => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Whole words only, so "app" does not match "happen"; a plural "s" still counts.
const englishWordPattern = (word: string): RegExp =>
  new RegExp(`(?<![A-Za-z])${escapeRegExp(word)}s?(?![A-Za-z])`, "i");

const ENGLISH_PATTERNS: Readonly<Record<string, readonly RegExp[]>> = Object.fromEntries(
  ICON_NAMES.map((name) => [name, (ENGLISH_ICON_WORDS[name] ?? []).map(englishWordPattern)]),
);

const matchesRule = (language: CourseLanguage, text: string, name: IconName, japaneseWords: readonly string[]) =>
  language === "ja"
    ? japaneseWords.some((word) => text.includes(word))
    : (ENGLISH_PATTERNS[name] ?? []).some((pattern) => pattern.test(text));

const matchedIcon = (language: CourseLanguage, text: string): IconName | undefined =>
  ICON_RULES.find(([name, words]) => matchesRule(language, text, name, words))?.[0];

/** The icon that best pictures slide text: the first text with a matching word wins; "shield" when none match. */
export const iconForLanguage = (language: CourseLanguage, ...texts: string[]): IconName =>
  texts.reduce<IconName | undefined>((found, text) => found ?? matchedIcon(language, text), undefined) ?? "shield";

export const iconFor = (...texts: string[]): IconName => iconForLanguage("ja", ...texts);
