# 動画を Release から直接再生する

Part of #142

## 背景

明るいスライドで全講座を描き直すと、背景が動き続けるぶん動画が圧縮しにくくなり、合計が GitHub Pages の上限（サイト全体で 1GB。`pages.yml` の容量検査もこれで止める）を超えた。書き出し設定は以前と同じで、背景の動きを止めるとサイズが大きく減ることは試し書き出しで確かめた。

選んだ方針：背景はそのままにして、動画を Pages の外に置く。置き場所は、今もアップロード先にしている Release `videos`。

## 変更

- `packages/course/src/index.ts`：`VIDEO_RELEASE_URL` と `videoUrl(courseId)` を足す。`videoFileName` は描き出し先（`packages/web/public/videos/`）の名前として残す
- `packages/web/src/views/CourseView.vue`：動画の `src` を `videoUrl` にする。字幕は今までどおり Pages から読む
- `.github/workflows/pages.yml`：Release から mp4 を取り込む手順と容量検査をやめる
- `package.json` の `video:publish`：アップロードだけにする（差し替えた時点でサイトの動画も変わるので、公開ワークフローを回し直す必要がない）
- `README.md`：公開の手順を書き直す
- `test/test_video_url.ts`：サイトが求める名前と、描き出し（とアップロード）で付く名前が一致すること

## 公開の順番

1. この変更をマージする（Release の今の動画をそのまま再生するので、見た目は変わらない）
2. 描き直した動画を `yarn video:publish` でアップロードする
3. 長さと字幕の PR をすぐにマージする（この間だけ、新しい動画に古い字幕が付く）

## 確かめたこと・確かめていないこと

- Chrome（ヘッドレス）で Release の mp4 を読み込み、途中まで飛ばせることを確かめた
- Release はファイルを `application/octet-stream` の添付ファイルとして返す。Safari が再生するかは確かめられていない（自動操作が有効になっていない）
- GitHub が Release を動画配信に使うことを想定していないため、アクセスが多いと制限されるおそれがある
