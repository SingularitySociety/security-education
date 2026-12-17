# 高校生・大学生向けの社会のリテラシーの講座（#185）

## 目的

高校生・大学生が社会に出るときに出会う誘い・契約・お金・情報の落とし穴を、短い再現ドラマと講座と確認テストで学べるようにする。題材は #185 の 22 本。

## 方針

- 新しいカテゴリー「社会に出る前に知っておくこと」（`youth`、対象は高校生・大学生）にまとめ、並びは「ニュースや情報を確かめる」の次。講座の id は `youth-` で始める
- 大人向けの講座と同じ形：冒頭に再現ドラマ（Kotodama の声、効果音つき）→ スライドとナレーション（Kokoro、YomiScript の読み）→ 確認テスト
- ドラマの登場人物は高校生・大学生。人物・会社・サービス・番号・アドレスはすべて架空（`.example`、実在しない番号）
- 実在のサービス名・人物・団体名は出さない。制度や相談先は公的な情報で確かめ、出典の資料名は出さない
- 相談先は公的な窓口を正しく案内する（消費者ホットライン 188、警察、#9110、労働基準監督署、法テラスなど）。命や身の安全に関わるときは 110・119 を先に
- 既存の講座（`fake-side-jobs`、`investment-romance-scams`、`media-primary-sources`、`sextortion` など）と重なるところは、若い人の入口と目線に絞る
- 3 本ずつ PR にする。それぞれ声を作る前に外部のレビューを通し、読みはかなに戻して点検する

## 作り方（1 回分）

1. 講座（`packages/course/src/courses/youth*.ts`）とドラマ（`packages/video/src/dramas/youth*.ts`）を書き、登録する
2. 声を作る前に、事実・助言の安全さ・確認テスト（正解の位置・語の手がかり・長さで当てられないこと）を外部のレビューで点検する
3. 読み（`packages/video/readings/<id>.json`）を一語ずつ書き、`readings:check` と、かなに戻した一覧の点検を通す
4. `yarn video:voice` → `yarn video:drama <id> --kotodama` → `yarn video:render` → `yarn video:subtitles`。音声認識と静止画で確かめる
5. 新しいタグで日本語の全講座の動画を上げ（`yarn video:publish`）、配信を確かめてから PR をマージする。ss_website には別の PR で取り込み、本番に出す

## 1 回目：`youth-mlm`・`youth-pseudoscience`・`youth-money-basics`
