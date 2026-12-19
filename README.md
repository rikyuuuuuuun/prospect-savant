# Prospect Savant｜チーム分析ダッシュボード

ProspectのA〜Dチームを、Baseball Savant風のパーセンタイル表示で比較するスタッフ共有用ページです。

## スタッフの共通ログイン

表示改修時は [Savant UIの改修・確認手順](docs/ui-maintenance.md) を参照してください。

閲覧先は [Googleログイン付きサバント](https://prospect-portal.rikuhirata713.chatgpt.site/savant/) です。ポータルと同じGoogleアカウント・同じ7日間のセッションを使用し、旧GitHub Pages URLも画面指定を維持してこの入口へ移動します。

表示と日次公開の両workflowは`node scripts/build-staff-pages.mjs . _site`で検証済み表示・数値を単一の`savant-bundle.json`へまとめ、Pagesの`index.html`には移動用ページを配置します。`index.html`の分析UI本体は引き続きこのリポジトリで管理します。日次更新・匿名集計のルールと公開データの範囲は変更しません。スタッフの認証情報やアクセス履歴をこの公開リポジトリへ保存しません。

## 公開データの範囲

- 全体・A〜Dの会員構成（学年相当・在籍期間・男女比・年齢層・在籍状態・入会年度）。[集計定義と更新経路](docs/member-composition.md)
- チーム単位の集計指標
- 会員数と前月末比の純増減
  - 月次元データで確認できない場合は、同じ会員定義の前月末日次保存値を推定基準として保持し「推定・月次締め未確定」と表示します。該当日の保存値がなければ比較対象外のままとし、月次元データで確認できた時点で推定表示を解除します。
- 定着・入会・イベント・成長・家庭継続の各スコア
- 一般会員が参加できる合同練習会など、開催済み対象イベント6件のチーム別実参加人数・開催日時点の人物単位運用会員数・参加率
- 2026高難度特化練習会は8/9・8/23を1イベントとして合算し、延べ224人（124＋100）を集計。8/23の2コマ加算を保持し、継続参加率も両日を同一イベントとして人物単位で計算。会員分母は開始日8/9時点
- イベント力は平均実参加率70％＋累積継続参加率30％を、対象実績のMAX＝100点で換算
- 大会参加者限定の大会用・大会特別練習は履歴を保持したまま、イベント力・参加率推移・開催回数から除外
- Dチームは2025年4月の発足後だけを評価し、2024夏合同練習会は「発足前・評価対象外」として表示
- 開催前イベントの「開催予定・暫定」表示（イベント力・実績ランキング・参加率・開催回数から除外）
- 前回公開時点から変化したチーム集計値
- データ品質の集計値

会員個人情報、会場名、金額、請求明細、Google SheetsのURL、APIキーなどの内部情報は含みません。

## 更新方法

通常の数値更新は次の4ファイルを差し替えます。見た目と操作は `index.html` で管理します。

- `data.js`: 主要指標、チーム比較、前回公開スナップショット
- `event-data.js`: 対象イベント履歴、開催予定イベントの暫定情報、A〜Dの実参加率
- `retention-data.js`: 入会後の定着曲線
- `school-age-data.js`: 学齢節目別の継続率
- `trial-data.js`: 当日の体験予約人数と年度入会率の分子・分母（A〜Dの匿名集計のみ）

`event-data.js` のイベント名は、公開対象外の施設・会場名を除いた表示名を使用します。
`events` は開催済みかつ一般会員対象の正式集計だけ、`upcomingEvents` は開催前の暫定情報だけを保持します。開催前の申込数を実参加人数として扱いません。
会員数は人物単位運用会員（在籍・休会・退会予定を含み、退会・削除を除外）です。イベント参加率の分母も現在値を遡及せず、各開催日時点の同じ人物単位運用会員を再構成します。B/C競合はBへ一意化し、承認済みの会費ペイ外例外は有効期間だけを反映します。

イベント力は `scoringVersion: v7-operational-member-denominator` を使用し、`data.js` と `event-data.js` の版を一致させます。前回が別スコア版の場合、前回差・総合点差は比較対象外です。

## GitHub Actionsによる自動更新

`.github/workflows/daily-savant-publish.yml` は毎日 **06:07 / 07:30 / 08:45 JST** に予定されています。GitHubのschedule起動は実測で約2時間遅れるため、定期実行と回復watchdog経由の実行は、会員同期などの上流が準備完了になるまで最大60分、5分間隔で待機します。待機後も未準備で09:30 JSTを過ぎていれば、従来どおり `DAILY_SOURCE_DEADLINE_MISSED` で失敗します。時刻どおりの起動は `ops/external-trigger/` が担います（Cloudflare Cronが07:35 / 08:50 / 09:45 / 11:30 JSTに回復workflowをdispatchし、当日公開済みならno-op）。さらに補助として、既存のGPT監視による `.github/savant-recovery-trigger` のpulseで行います。pulseはPR/mergeを作らず、mainから `automation/savant-recovery-<id>` branchを作ってtrigger file 1件だけを変更してpushすれば足ります（Recoveryがtrigger file以外の差分を検出した場合は起動せず失敗、成功時はbranchを自動削除）。公開は常にmain上のcanonical publisherだけが行い、pulseは日付判定のため公開済みの日は何もしません。手動実行は既定でdry-runです。`publish=true` は `main` 上で実行した場合だけ、検証済みの公開7ファイルを単一commitで反映し、GitHub Pagesへ配備します。変更がない日はcommitしません。並行実行は待機させ、二重更新や強制pushはしません。

Repository Secretsには値を出力・commitせず、次だけを設定します。

- `SAVANT_SPREADSHEET_ID`：中央Savantダッシュボード
- `GOOGLE_SERVICE_ACCOUNT_JSON`：Sheets APIのread-only Service Account JSON
- `PROSPECT_TRIAL_SHEET_IDS_JSON`：A〜D体験管理シートIDだけを持つJSON

Service Accountは中央Savant、A〜D体験シート、および既存の98 IMPORTRANGEが指す会員マスターを閲覧できる必要があります。Sheets APIのread-only scopeだけを利用します。各チームの体験シートは見出しを確認し、A列の日付・受付ID注記を読みます。正本で当日分と確認した日付空欄の受付行に限り、同じ会場のE〜G列（出席確認・入会・備考）で日程変更を照合します。備考本文は保存せず、確認結果だけを再読照合します。会員マスターの14から受付・ルート・処理状態・私的AI判断マーカー、09から受付キー・日付・チーム・既存注記の必要列だけを読み、氏名列は取得しません。年度の入会数・体験数は中央ダッシュボードの`06_入会力（年度）`を正本として読みます。日付・注記・ルート・受付の生データはメモリ内で照合し、出力するのは匿名集計と品質件数だけです。認証情報を出力せず、`.private/`は常に削除します。

公開前には、中央ダッシュボードの年度値・年度入会率・相対スコアがA〜Dで完全に整合することを必須にしています。年度値は、会員マスターの基準日付き匿名集計とも照合します。今年・前年の実体験数と体験からの入会数、年度、基準日、集計定義、合計が一致しない場合は公開を停止します。会員数の同期日だけが新しくても、古い月次保存値を年度値として公開しません。A〜D体験シートの用途は当日人数だけです。中央ダッシュボード内の不整合、未知イベント、列構成変更、検証失敗時はmainを変更しません。

「年度実入会」は入会日が年度内の件数（再入会を含む）、「年度 体験→入会率」は年度内に実体験した人のうち入会した割合です。集計対象が異なるため、実入会数を体験→入会率の分子へ置き換えません。詳細は [年度入会の集計と照合](docs/annual-admission-consistency.md) を参照してください。

GitHub Pagesは、最初の本番手動実行直前に `Settings > Pages` のSourceを `GitHub Actions` へ切り替えます。`GITHUB_TOKEN`で作成したcommitは従来のブランチ公開を起動しないため、同workflowの`deploy-pages`で配備します。Pages配備に失敗した場合は、強制pushを使わず公開7ファイルだけを通常のrevert commitで直前の値へ戻し、その直前版を再配備します。復旧できない場合はworkflowを失敗として停止します。

## Atomic snapshot validation

Public data updates are treated as one snapshot. Every update must change these files together in one branch and one reviewed commit:

- `data.js`
- `event-data.js`
- `retention-data.js`
- `school-age-data.js`
- `snapshot-manifest.json`

### 新規入会の匿名通知

スタッフ版は、会員マスターの入会日で数えた年度実入会を、同一年度・同一定義の前回公開分と比較します。E連携前の保存版はA〜D、連携後はA〜Eが対象です。

再入会を含み、年度開始日から基準日の締め時刻までを数えます。過去の入会者の所属を訂正したときは、同じ入会日・主チーム列で前回の締め時点も再集計します。二度の読み取りが一致し、前回公開の全チーム合計を再現できた場合に限り、通知用の比較値に訂正後の所属を使います。年度累計と前回の公開記録を保持し、通知には比較期間に増えたチームと人数を表示します。

Before opening or merging a pull request, run:

```bash
npm test
npm run validate:snapshot
```

`snapshot-manifest.json` records the snapshot ID, as-of date, score version, and Git blob hash of each public data file. CI rejects partial updates, cross-file score mismatches, event eligibility regressions, unreconciled participant totals, and prohibited private identifiers or URLs.

## 体験集計の更新

`trial-data.js` は既存4ファイルのスナップショットとは独立した、当日性が必要な匿名集計です。公開ファイルに含めてよいのは A〜D の人数、合計、年度の入会数・体験数だけです。会場名、氏名、行情報、Google Sheets URL / ID、認証情報は入力・出力ともにリポジトリへ置きません。

非公開の定期ジョブで各チームの体験管理シートを読み、`Asia/Tokyo` の当日について各会場タブの `体験予約日` を集計した後、次の最小入力だけを渡します。0人は `status: "ok"` と明示し、取得失敗は `status: "unavailable"` として `teams: null` にします。失敗時に 0 を出力してはいけません。

```bash
node scripts/publish-trial-data.mjs <private-aggregate.json>
```

年度の各チーム `admissions / trials` は、既存 `data.js` の年度入会率と小数1桁まで一致しなければ公開処理を停止します。生成後は `trial-manifest.json` のハッシュと、公開ファイルにURL・シートID・会場・個人情報がないことも `npm run validate:snapshot` で検証します。

既存の人物単位運用会員スナップショットも同時に更新する非公開の定期ジョブは、次を使えます。両方の入力は最小の匿名集計だけに限定し、ジョブ設定・OAuth・Sheets ID はリポジトリ外の秘密管理に置きます。

```bash
node scripts/publish-daily-savant-snapshot.mjs <private-operational.json> <private-trial-aggregate.json>
```

The first manifest is a baseline for the existing public files. It does not reclassify the 2026-08-13 retention-only commit as an atomic update; the next generated snapshot must update all four files and the manifest together.

## Operational-member snapshot generation

The public operational-member count is generated from a private, normalized canonical roster. The private input is not committed and contains opaque person keys only; names, contact details, Workspace URLs, and membership-source credentials are never accepted by this repository.

The generator enforces one person per final team, includes only `在籍` / `休会` / `退会予定`, excludes `退会` / `削除`, requires an explicit active approval for team conflicts and non-source exceptions, and fails closed on unknown states or ambiguous teams.

```bash
node scripts/publish-operational-member-snapshot.mjs <private-input.json>
```

It updates the public aggregate in `data.js`, stamps all four public data files with one snapshot ID, and refreshes `snapshot-manifest.json`. Member net change is calculated only from the exact previous calendar month-end snapshot under the same member definition; otherwise it fails closed as not comparable. The daily `comparison` remains independent so new-admission notices and previous-public movement continue to use the prior publication.

## 紹介力への移行

`referral-volume-rate-v2` の匿名集計が公開元で検証できた時点で、第5指標を家庭継続力から紹介力へ切り替えます。内部キー `family` は互換性のため保持します。

- 4月〜翌3月の紹介による初回実体験は子ども1人につき1ポイント。同じ家庭が5人紹介すれば5ポイント。
- 紹介者未入力は0点。既存会員の兄弟姉妹と判別できる入会は空欄でも1ポイント。
- 同じ子の再体験・入会を二重加算しません。過去の未記録紹介は推定しません。
- 人数と紹介率をそれぞれ中央値順位パーセンタイルへ変換し、人数70％＋紹介率30％で合成します。紹介率＝年度紹介pt÷基準日の運用会員数（100％を超える場合もあります）。総合配点15％を維持。全チーム紹介0人なら0点。会員数未確定・0人は算出せず公開を止めます。
- 画面には相対点と紹介ポイント実数・紹介率％、紹介体験／兄弟姉妹の内訳を表示します。定義変更・年度変更をまたぐ紹介力と総合点の差は表示しません。
- 同じ総合点のチームは同順位です。紹介元の氏名・人物ID・世帯ID・子どもの行データは取得・公開しません。

紹介集計の基準日と公開スナップショットの基準日が一致し、元シートのREADY、合計・内訳・相対点の照合を通るまで公開しません。既存の会員同期ゲート・公開7ファイルの一括検証・本番preflightも維持します。

### 受付単位の体験集計判断

- 私的14 AIの `PROSPECT_ANALYTICS_DISPOSITION_V1` マーカーを同じ行のA受付IDに厳密に結び付けます。`EXCLUDE_TEST` / `EXCLUDE_OWNER` は集計対象外、`HOLD_UNDATED` は日付確定待ちです。Xラベルだけで除外せず、未知・破損・複製マーカーは公開を停止します
- A列注記の受付IDは14 G/Hの実ファイル・タブと照合し、14 Oの正本体験日に一致する行が1行の場合のみ14 Eの有効チームへ1件として集計します。同じルートで古い日付の行に受付ID注記が残っている場合は再計上せず、`supersededRows`を内部ログへ残します。全行のルート確認、14と09 Sの一意・同日・同チーム照合、再読一致を必須とし、同日の複数行・正本日より新しい行・不正日付・ルート違い・除外/保留の重複は停止します。注記のない手入力行は従来どおり物理ファイルのチームです。保留行に日付を入れただけでは復帰せず、GASの本人・ルート・受付・日付確認でマーカーが解除されるまで保留です
- 14の反映済または判断済コホートについて、09 Sの正本受付IDで一意性・同日・同チームを確認します。古いR注記の矛盾は匿名警告件数に分離し、Sが空の行を注記や生成IDで合格扱いにしません。除外・保留に残る09履歴は補助キーも含めて保全確認し、あれば停止します
- 読取後に日付・注記・私的判断・突合・構造・正本リンクを再読して一致を確認します。公開処理は匿名品質レシートを必須とし、未解決や品質異常を正常値で上書きしません。受付ID、タブ名、ファイルID、注記は公開スナップショットへ含めません
