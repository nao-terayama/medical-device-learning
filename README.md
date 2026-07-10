# Medical Device Learning

医療機器業界向け ナレッジ＆英語学習アプリ(PWA)。
専門用語・略語・フレーズを「調べる」「覚える」「復習する」を1つのアプリで完結させる、自分専用のフラッシュカードアプリです。

詳細は [医療機器英語学習アプリ_要件定義書.md](./医療機器英語学習アプリ_要件定義書.md) を参照。

## 技術構成

- Vanilla JS / HTML / CSS(ビルド不要・サーバー不要)
- IndexedDB(カード・学習履歴・カテゴリをローカル保存)
- Web Speech API(en-US 読み上げ)
- manifest.json + Service Worker(PWA・オフライン対応)

## ファイル構成

```
index.html        全画面(ホーム/学習/ナレッジ/統計/カード編集)+ タブバー
css/style.css     スタイル(白ベース・アクセント1色・セーフエリア対応)
js/db.js          IndexedDB レイヤー(cards / sessions / categories)
js/seed.js        サンプルカード初期データ(初回起動時のみ投入)
js/srs.js         SRSロジック(4段階評価・係数はこのファイルで調整)
js/speech.js      発音機能(speechSynthesis)
js/knowledge.js   ナレッジ(検索・一覧・詳細)
js/edit.js        カード編集(新規・編集)
js/study.js       フラッシュカード学習
js/stats.js       統計(学習時間・枚数・正答率・継続日数)
js/app.js         画面遷移・初期化
manifest.json     PWAマニフェスト
sw.js             Service Worker(アプリシェルをキャッシュ)
icons/            アプリアイコン
```

## 開発時の動作確認

```sh
python3 -m http.server 8340
# → http://localhost:8340 を開く
```

JS/CSS を変更したら `sw.js` の `CACHE_NAME` のバージョンを上げること
(キャッシュ優先のため、上げないと変更が反映されない)。

## GitHub Pages へのデプロイ

1. GitHub リポジトリを作成して push
2. Settings → Pages → Branch: main / root を選択
3. iPhone の Safari で公開URLを開き「ホーム画面に追加」
