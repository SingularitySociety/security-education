# 動画を Release から直接再生する

> 配信先は後に Cloudflare R2 に移した（Safari が Release の動画を再生しないため）。`plans/feat-videos-from-r2.md`

Part of #142

## 背景

明るいスライドで全講座を描き直すと、背景が動き続けるぶん動画が圧縮しにくくなり、合計が GitHub Pages の上限（サイト全体で 1GB。`pages.yml` の容量検査もこれで止める）を超えた。書き出し設定は以前と同じで、背景の動きを止めるとサイズが大きく減ることは試し書き出しで確かめた。

選んだ方針：背景はそのままにして、動画を Pages の外に置く。置き場所は、今もアップロード先にしている Release `videos`。

## 変更

- `packages/course/src/index.ts`：`VIDEO_RELEASE_TAG`・`VIDEO_RELEASE_URL`・`videoUrl(courseId)` を足す。`videoFileName` は描き出し先（`packages/web/public/videos/`）の名前として残す
- `packages/web/src/views/CourseView.vue`：動画の `src` を `videoUrl` にする。字幕は今までどおり Pages から読む。読み込めなかったときの案内を、開き直しを勧める文にして `role="alert"` を付ける
- 字幕：`subtitleFileName` を `subtitles/<VIDEO_RELEASE_TAG>/<id>.<形式>` にし、今の字幕を `subtitles/videos/` に移す。字幕は Pages から読むので、公開前から開いていたタブ（前のタグの動画を再生し続ける）が新しい字幕を読んでずれないよう、タグごとのフォルダに分けて前のフォルダを残す。Release に字幕を置く案は、Release が他のサイトからの読み込みを許す見出し（`Access-Control-Allow-Origin`）を返さず、字幕を読み込めないので採らない
- `.github/workflows/pages.yml`：Release から mp4 を取り込む手順と容量検査をやめる
- `video:publish`（`packages/video/scripts/publish-videos.ts`）：`VIDEO_RELEASE_TAG` の Release を作り、足りない mp4 だけを上げ、全講座ぶんが同じ中身でそろったかを SHA-256 で確かめる。配信中のファイルと中身が違うとき、上げかけ（GitHub が途中で失敗したときに残すファイル）があるときは、何も消さず上げずに止まる（同時に走る別の公開が上げ終えたファイルを消さないため。上げかけが残ったら新しいタグで作り直す）。どの `gh` 呼び出しも `REPOSITORY_URL` のリポジトリにホスト名ごと固定し、下書きの Release は断る。タグは URL の一区切りに収まる小文字の文字だけにする（大文字小文字だけ違うタグが macOS で同じ字幕フォルダにならないように。字幕の書き出しと公開の両方で確かめる）（判断は `packages/video/src/releasePlan.ts`、手順は `packages/video/src/publishVideos.ts`。`gh` を差し替えてテストする）
- `README.md`：公開の手順を書き直す
- テスト：`test/test_video_url.ts`（サイトが求める名前と描き出しで付く名前の一致、一講座ぶんの完全なアドレス）、`test/test_release_plan.ts`、`test/test_publish_videos.ts`

## 公開の手順と、上書きしない理由

`gh release upload --clobber` は古いファイルを消してから新しいファイルを上げるので、同じタグに上げ直すと、その間（失敗すればその後も）公開中の講座の動画が見られなくなる。また動画だけ先に変わると、ドラマの分だけずれた古い字幕が付く。

そこで描き直しのたびに新しいタグの Release を作る：

1. `VIDEO_RELEASE_TAG` を新しい名前にし、`yarn video:subtitles` で新しいタグのフォルダに字幕を書き出してから `yarn video:publish`（公開中のサイトは古いタグのまま）
2. タグ・長さ・字幕（新しいタグのフォルダ）を一つの PR でマージする。前のタグの字幕フォルダは残す。公開ワークフローの一回の反映で、三つが一緒に切り替わる
3. 古い Release は残す。戻すときはタグと長さを前のものに戻し、字幕フォルダはどちらも残す

この PR 自体はタグを今の `videos` のままにするので、マージしても見た目は変わらない。

## 確かめたこと・確かめていないこと

- Chrome（ヘッドレス）で Release の mp4 を読み込み、途中まで飛ばせることを確かめた
- Release はファイルを `application/octet-stream` の添付ファイルとして返す。Safari が再生するかは確かめられていない（自動操作が有効になっていない）
- GitHub が Release を動画配信に使うことを想定していないため、アクセスが多いと制限されるおそれがある
