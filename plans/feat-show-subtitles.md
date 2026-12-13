# 講座ページの動画に字幕を出す

issue #136

- `CourseView.vue` の `<video>` に `<track kind="subtitles" srclang="ja" label="日本語">` を足し、`subtitleFileName(courseId, "vtt")` を指す。
- `default` は付けない。字幕は見る人が再生画面のメニューから出す（動画の画面にも見出しや要点の文字があり、重なるため）。
- 字幕ファイルは #135 で作る。
