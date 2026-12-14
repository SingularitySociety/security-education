# AWS のセキュリティの基礎のコースを足す（#152）

## 目的

`cloud-basics`（クラウドの基本設定）の AWS での具体編として、AWS が用意している守りの仕組み（CloudTrail・Config・GuardDuty・Inspector・Security Hub・WAF・KMS）が何のためにあり、まず何を有効にするかを、動画と確認テストで学べるようにする。

## 方針

- id は `aws-security-basics`。カテゴリーは「開発者向け」の `cloud-basics` のすぐ後
- 仕組みを役割で分ける：記録する（CloudTrail・Config）→ 見つける（GuardDuty・Inspector）→ まとめる（Security Hub）→ 防ぐ・守る（WAF・KMS）
- 金額は書かない（料金はよく変わる。WAF は 2027-02-01 に料金の形が変わる）。料金がかかるかどうか、無料で試せるかと、公式の資料で確かめることだけを書く
- Security Hub は 2025年12月に一般提供が始まった新しい Security Hub と、それまでの Security Hub CSPM の二つとして説明する。両方を有効にすると、点検に使う Config の記録は自動で始まる
- まず始める順番は AWS の決めた順ではなく「例」として示す：ルートユーザー → 知らせ（担当者・予算の通知）→ 全リージョンの証跡 → GuardDuty（通知を試す）→ Security Hub・CSPM・Inspector → 必要に応じて WAF・KMS
- 会話の場面は、使っていないリージョンでの暗号資産に関係する通信を GuardDuty が見つけた土曜の夜。待たずに知らせ、記録を残し、CloudTrail で使われた認証情報を確かめて止める
- 確認テストは16問（1回に5問）

## 出典（確かめた日：2026-12-14）

- CloudTrail のイベント履歴（90日・無料・リージョンごと）: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html
- CloudTrail の料金（管理の操作の最初の一つのコピーは無料）: https://aws.amazon.com/cloudtrail/pricing/
- データイベント: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html
- ログファイルの検証: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html
- Config の記録: https://docs.aws.amazon.com/config/latest/developerguide/stop-start-recorder.html 、料金: https://aws.amazon.com/config/pricing/
- GuardDuty のデータソース・30日の試用・全リージョンの推奨: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html 、深刻度: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings-severity.html 、通知（EventBridge）: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html
- Inspector: https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html
- Security Hub と Security Hub CSPM: https://docs.aws.amazon.com/securityhub/latest/userguide/what-are-securityhub-services.html 、Config の自動の記録: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-setup-prereqs.html
- WAF: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl.html 、料金の変更: https://aws.amazon.com/waf/pricing/
- KMS のキーポリシー: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html 、削除（7〜30日の待ち時間）: https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html
- ルートユーザー: https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html
- AWS Startup Security Baseline: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-startup-security-baseline/securing-your-account.html

## 確かめ方

- 台本は書く前に Codex で事実と設問を点検し、指摘（Security Hub と Config の関係、GuardDuty の通知、q3 の正答の一意性など）を反映した
- `yarn test`（読みが台本と一致、問題の数、字幕・動画の長さ・共有画像）、`yarn lint`・`yarn typecheck`・`yarn build`
- 動画を描き出して見て、聞く
- 確認テストは、選択肢を表示幅の順に並べ、同じ順位を選び続けた場合の合格率を、出題の全組み合わせで確かめた（同じ幅は均等に按分）。どの順位でも、でたらめに選ぶのと変わらない
- マージの前に、新しいタグ `videos-2026-12-14.2` で全講座の動画を R2 に上げる（`yarn video:publish`）
- マージ後、ss_website で `yarn upstream:pull security-education` を実行し、講座の掲載と再生を確かめる（別の PR）

## 範囲の外

- 立場別ページ「開発する人へ」には入れない。あのページは特定のクラウドによらないコースでそろえている（AWS を使うかどうかは人による）
