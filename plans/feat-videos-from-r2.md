# 動画を Cloudflare R2 から配る

#147

## 起きていること

動画は GitHub の Release から配っていた（`plans/feat-videos-from-release.md`）。Release はファイルを `application/octet-stream`・ダウンロード扱いで返すので、Safari が動画として再生しない。返し方はこちらから変えられない。

## 直し方

- 動画を Cloudflare R2 の入れ物に `<タグ>/<講座>.mp4` として置き、独自ドメイン `security-videos.receptron.org` から配る。`receptron.org` は Cloudflare で管理しているので付けられる。R2 は `video/mp4` で返し、範囲指定の読み込み（206）に応える（試験用の 1 本で確かめた）
- `videoUrl` を `https://security-videos.receptron.org/<タグ>/<講座>.mp4` にする。タグ・字幕・長さの扱いは変えない（タグの名前 `VIDEO_RELEASE_TAG` は、使われている場所が多いので据え置く）
- `yarn video:publish` の上げる先を Release から R2 に替える。`aws s3api`（R2 は S3 と同じ窓口を持つ）を使い、鍵は `packages/video/.env`（git の対象外）から読む
  - 上書きしない：`put-object --if-none-match '*'`。中身の違うファイルが既にあれば、何も上げずに止まり、新しいタグを勧める
  - 照合：上げるときに `--checksum-sha256` を渡して R2 に中身を確かめさせ、最後に全ファイルの SHA-256 を読み直して手元と比べる。SHA-256 の記録が無いファイルは「違う」として扱う
  - ファイルの住所はタグごとに変わるので、`Cache-Control: public, max-age=31536000, immutable` を付ける
  - Release にだけあった「上げかけ」という状態は R2 には無いので、その判断と `gh` まわりは消す
- 判断は `packages/video/src/publishPlan.ts`、手順は `packages/video/src/publishVideos.ts`（入れ物を差し替えてテストする）、SHA-256 の書式の変換は `packages/video/src/bucketChecksum.ts`
- 既存の Release は消さない（使わなくなるだけ）。R2 に移す前のタグ `videos` は R2 に無いので、そこまで戻すなら `videoUrl` も Release のアドレスに戻す
- `aws` の失敗は、操作名・キー・終了コードと、鍵の値を伏せた標準エラーの 1 行だけを伝える（子プロセスの生のエラーは添えない）。`aws` に渡す環境変数は `PATH`・`HOME`・`TMPDIR` と R2 の鍵だけにし、AWS の設定ファイルも読ませない（手元の AWS のセッションや設定が R2 への要求に混ざらないように）。一覧は、`aws` が全ページを取り終えたときに出す形（`Contents`・`RequestCharged`・`Prefix` だけで、`Prefix` が頼んだもの、中身はその下のキー）だけを受け付け、それ以外は何も上げずに止まる（`Prefix` が無い・空の出力も止める。安全な形でも、知らない欄があれば止める。危ない形を一つずつ足すやり方は、指摘のたびに抜けが見つかったため）。ただし、入れ物が一覧から黙ってファイルを落とした場合は形では見抜けない。そのときも「無いときだけ置く」指定で上書きは起きず、最後の全件照合で止まる（途中まで上がったファイルは残るが、タグを切り替えるまではサイトから使われない）
- `NODE_DEBUG` が付いていたら、`video:publish` と `video:drama` は子プロセスを起こす前に止まる（Node のデバッグ出力は子プロセスの環境変数、つまり鍵をそのまま出すため）有無の問い合わせは手元にあるファイルの分だけ、8 件ずつ
- `aws` に渡す引数（上書きしない指定・SHA-256・形式・キャッシュ・鍵を環境変数だけで渡すこと）は `packages/video/src/r2Bucket.ts` に置き、実行役を差し替えてテストする
