# 職人キャリアアップ LP・申込フォーム（モック）

建設・土木の職人向けキャリアアップ相談の LP と 3 ステップ申込フォーム。ビルド不要の静的サイト。

## 構成
```
index.html          ページ本体
assets/css/style.css
assets/js/form.js   ステップ切替・入力チェック・完了表示
```

## ローカル確認
`index.html` をブラウザで開く、または `python3 -m http.server` で http://localhost:8000

## GitHub Pages で公開
1. このフォルダをリポジトリに push
2. Settings → Pages → Source: `Deploy from a branch` / `main` / `/ (root)`

## 未実装（TODO）
- 個人情報の取り扱い・利用規約の本文（`.terms` 内）
- 実績数値・利用者の声（ダミー）
- 送信処理：`form.js` の完了処理で `fetch()` により API / Google フォーム / フォーム送信サービス等へ POST する
