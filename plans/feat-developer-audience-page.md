# 開発する人へ：立場別のページを足す（#151）

## 目的

開発者向けのコースは四つのカテゴリー（開発ツールとコマンド・開発者向け・監視と調査・情報システム担当の基本）に分かれていて、受ける順が示されていない。「家族に送る」「中小企業で使う」と同じ形で、開発する人が何をどの順で受けるかを一つのページにする。

## 方針

- `packages/course/src/audiencePages.ts` に `developers` を足す。ページ・トップの入口・サイトマップ・JSON-LD はこのデータから組み立てられる
- 順番は issue の案のとおり：まず全員で（秘密・道具・コマンド）→ 作るとき（設計・セッション・Web・API・クラウド）→ 運用するとき（ログ・侵入検知・入口）→ 事故が起きたとき（初動・フォレンジック・報告）
- チェックリストは `dev-it`
- 共有用の画像 `packages/web/public/og/for-developers.png` を `yarn workspace @security-education/video og for-developers` で作る
- 「無料で、登録はいりません」と書く

## 確かめ方

- `test/test_audience_pages.ts`：全コース ID が実在し、ページに全コースのリンクがあり、トップからつながる
- ビルドした `/for/developers/` をブラウザ（スマホの大きさ）で開く
- ss_website に `yarn upstream:pull security-education` で取り込み、`/learn/security/lectures/for/developers/` に出ることを確かめる（別の PR）
