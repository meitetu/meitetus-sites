# めいのーど's site (Node.js + UDデザイン版)

既存サイト ([meitetu/meitetus-sites](https://github.com/meitetu/meitetus-sites)) を **Node.js (Vite)** ベースの構成へ移行し、**ユニバーサルデザイン (UD)** を取り入れた個人サイトです。Cloudflare Pages へそのままデプロイできます。

## 主な特徴

- **Node.js + Vite モジュラー構成**: リンク集は `src/data/links.yml`（YAML形式）で簡単に追加・編集でき、プロフィールやガジェットは `src/data/siteData.js` で一元管理しています。
- **Cloudflare Pages / Functions 対応**: `.node-version` (`22`)、`wrangler.toml` (`compatibility_date = "2026-08-04"`)、およびサンプルAPI `functions/api/site-info.js` を同梱しています。
- **ユニバーサルデザイン (UD)**:
  - 日本語UDフォント **BIZ UDPGothic** と高視認性欧文・等幅フォントを採用
  - 色覚多様性 (CUD) に配慮した高コントラスト配色と、色だけに頼らないアイコン＋枠線＋ラベル表現
  - ヘッダーの「表示設定 (UD)」から **文字サイズ（標準 / 大 / 特大）**・**高コントラストモード (WCAG AAA)**・**アニメーション軽減** を切り替え可能
  - スキップリンク、44px以上のタップ領域、視認性の高いフォーカスリング、キーボードでのタブ切替に対応

## ローカルでの起動・ビルド

```bash
npm install
npm run dev      # 開発サーバーを起動
npm run build    # dist/ へ本番ビルド
npm run preview  # ビルド結果をローカル確認
```

## Cloudflare Pages へのデプロイ設定

1. このプロジェクトの中身を GitHub リポジトリへ push します。
2. Cloudflare Pages のビルド設定で以下を指定します。
   - **Framework preset**: `Vite` (または `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. デプロイ完了後、`/api/site-info` にアクセスすると Pages Functions の JSON レスポンスを確認できます。
