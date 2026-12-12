# 講座動画の字幕ファイル（SRT と WebVTT）

issue #134

## 目的

講座動画のナレーションどおりの字幕を、SRT と WebVTT の両方で用意する。

## 方法

- `generate-voice.ts` はナレーションを一文ずつ音声にし、間を空けてつないでから速さを変えている。一文ごとの位置（場面の音声の中での開始と終了）を、速さを変えた後の秒で `voice/<講座>/sentence-timings.json` に書く。
- `src/subtitles.ts`（純粋な関数だけ）が、場面の長さ（`durations.json`）と一文ごとの位置から、動画全体での字幕の時刻を組み立てる。場面の並び方と前後の余白は `CourseVideo` と同じ `sceneFramesFor` を使う。
- 字幕の文は読み（YomiScript）ではなく原文。`readings/<講座>.json` の一文ずつを `originalTextOf` で戻したもの。
- 長い文は句読点のあとで区切り、`MAX_CUE_CHARS` 以内の字幕に分ける。区切れない部分は文字数で切る。一文の時間は文字数に比例して分ける。
- `scripts/generate-subtitles.ts`（`yarn video:subtitles`）が `packages/web/public/subtitles/<講座>.srt` と `.vtt` を書く。小さな文字ファイルなのでリポジトリに入れる。
- フレームレートは `voice.ts` の `VIDEO_FPS` にまとめ、動画と字幕で同じ値を使う。

## 前提として確かめること

- 音声を作り直しても同じ音になるか。同じなら、今公開している動画を作り直さなくても字幕が合う。

## 範囲外

- サイトの動画に字幕を表示すること（`<track>`）。
