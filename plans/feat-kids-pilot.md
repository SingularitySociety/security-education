# 小中学生向け教材の試作（#153）

## 目的

マルモ（先生）とマコロ（生徒）の掛け合いで、小学生と中学生が IT とネットの守り方を学ぶ動画・字幕・クイズを作る。最初の試作は二つの話題を、小学生版と中学生版で一つずつ、計四本。

| ID                           | 話題                                  | 対象   |
| ---------------------------- | ------------------------------------- | ------ |
| `kids-elementary-passwords`  | パスワード                            | 小学生 |
| `kids-junior-high-passwords` | パスワード                            | 中学生 |
| `kids-elementary-strangers`  | ゲームや SNS で知らない人とのやり取り | 小学生 |
| `kids-junior-high-strangers` | ゲームや SNS で知らない人とのやり取り | 中学生 |

## 決めたこと

- **置き場所**: 教材と動画はこのリポジトリ、ページは ss のサイトに `/learn/kids/` として独立して置く（別の PR）。
- **一覧を分ける**: 英語版と同じく `kidsCourses` として `courses` の外に置き、`videoCourses` にだけ足す。日本語の講座一覧と既存の動画は変わらない。
- **動画の版を分ける**: `KIDS_VIDEO_TAG` を持つ版 `kids` を足す。公開は `yarn video:publish kids`。
- **声**: Kotodama。マルモは `Mikko`、マコロは `Kodama`。台詞ごとの表情を Kotodama の話し方に対応させる（ドラマと同じ対応表）。
- **掛け合いの持ち方**: 場面ごとに `dialogue`（話し手・表情・台詞）を持たせ、`narration` は台詞をつないで作る。字幕・クイズ・振り返りは既存の仕組みのまま使える。
- **絵**: Gemini で元の絵から作った六つの表情を `packages/video/public/kids/characters/` に置く。話している方が少し弾み、それぞれ最後に話した台詞の表情を保つ。
- **字幕**: 台詞一つが字幕一つ。頭に話し手の名前を付ける。

## 作るもの

1. `packages/course/src/kids.ts` — 型、`dialogueScene`（台詞から `narration` を作る）、`findKidsCourse`
2. `packages/course/src/courses/kids/*.ts` — 四つの講座
3. 声: `scripts/kids-voice.ts` で台詞ごとに Kotodama を呼び、場面の音声と台詞ごとの時間を書く
4. 動画: `CourseVideo` で、掛け合いのある講座だけ画面の下に二人と吹き出しを出す
5. 字幕: 掛け合いの講座は台詞を一文として扱う
6. テスト: 台詞の時間の計算、ID と版の振り分け、四本の講座のクイズと振り返り

## 確かめること

- `yarn format` / `yarn lint` / `yarn typecheck` / `yarn test`
- 四本を作って一コマずつ画面を見る（絵の位置、吹き出し、字幕）
- 日本語・英語の既存の動画と字幕が変わらない
