# signifiant 葉書ダウンロード — 準備リスト（tasks#2, 2026-12-07）

葉書QR → `https://seventhgarden.vercel.app/signifiant/` のゲート実装済み。
- ページ: `public/signifiant/index.html`（コード入力 + 試聴 + ダウンロード）
- 検証/配信 function: `api/sg.js`（コードリスト `api/sg-codes.json`、音源 `api/assets/signifiant.mp3`）
- 権利確認完了まで音源は置かない（function が 503 を返す）。`EVENT_INFO.releaseReady` は false。

## 用意需要的もの（櫻井さん側）
1. 音源ファイル: MP3 320kbps推奨（function配信なので50MB未満）。配置先 `api/assets/signifiant.mp3`
2. ジャケット画像: 1080x1080 JPG → `public/signifiant/jacket.jpg`
3. 曲名・クレジット表記（ページ表示用テキスト）
4. ダウンロードコード: 8文字英数字（例 `SG-A1B2C3`）。販売分に一致するリストを `api/sg-codes.json` へ（現状テスト用の `TEST-DEPLOY` のみ）
5. 葉書印刷文面: QR飛び先 URL（`?c=`付き個別QRか、共通QR+コード印刷のどちらか — 推奨は共通QR+個別コード）

## 動作確認
- `POST /api/sg {"code":"TEST-DEPLOY"}` → 503（音源待ち）＝ゲート動作証左
- `releaseReady: true` + 音源+ジャケ+実コード投入 → 本番でページ公開
