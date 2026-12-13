# 動画を Release から直接再生する

Part of #142

## 背景

明るいスライドで全講座を描き直すと、背景が動き続けるぶん動画が圧縮しにくくなり、合計が GitHub Pages の上限（サイト全体で 1GB。`pages.yml` の容量検査もこれで止める）を超えた。書き出し設定は以前と同じで、背景の動きを止めるとサイズが大きく減ることは試し書き出しで確かめた。

選んだ方針：背景はそのままにして、動画を Pages の外に置く。置き場所は、今もアップロード先にしている Release `videos`。

## 変更

- `packages/course/src/index.ts`：`VIDEO_RELEASE_TAG`・`VIDEO_RELEASE_URL`・`videoUrl(courseId)` を足す。`videoFileName` は描き出し先（`packages/web/public/videos/`）の名前として残す
- `packages/web/src/views/CourseView.vue`：動画の `src` を `videoUrl` にする。字幕は今までどおり Pages から読む。読み込めなかったときの案内を、開き直しを勧める文にして `role="alert"` を付ける
- `.github/workflows/pages.yml`：Release から mp4 を取り込む手順と容量検査をやめる
- `video:publish`（`packages/video/scripts/publish-videos.ts`）：`VIDEO_RELEASE_TAG` の Release を作り、足りない mp4 だけを上げ、全講座ぶんそろったかを確かめる。公開済みのファイルと大きさが違うときは上書きせずに止まる（どれを上げるかの判断は `packages/video/src/releasePlan.ts`）
- `README.md`：公開の手順を書き直す
- テスト：`test/test_video_url.ts`（サイトが求める名前と描き出しで付く名前の一致、一講座ぶんの完全なアドレス）、`test/test_release_plan.ts`

## 公開の手順と、上書きしない理由

`gh release upload --clobber` は古いファイルを消してから新しいファイルを上げるので、同じタグに上げ直すと、その間（失敗すればその後も）公開中の講座の動画が見られなくなる。また動画だけ先に変わると、ドラマの分だけずれた古い字幕が付く。

そこで描き直しのたびに新しいタグの Release を作る：

1. `VIDEO_RELEASE_TAG` を新しい名前にして `yarn video:publish`（公開中のサイトは古いタグのまま）
2. タグ・長さ・字幕を一つの PR でマージする。公開ワークフローの一回の反映で、三つが一緒に切り替わる
3. 古い Release は残す。戻すときはタグを戻すだけで済む

この PR 自体はタグを今の `videos` のままにするので、マージしても見た目は変わらない。

## 確かめたこと・確かめていないこと

- Chrome（ヘッドレス）で Release の mp4 を読み込み、途中まで飛ばせることを確かめた
- Release はファイルを `application/octet-stream` の添付ファイルとして返す。Safari が再生するかは確かめられていない（自動操作が有効になっていない）
- GitHub が Release を動画配信に使うことを想定していないため、アクセスが多いと制限されるおそれがある
