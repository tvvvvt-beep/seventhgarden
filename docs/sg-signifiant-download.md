# signifiant 葉書ダウンロード — 準備リスト（tasks#2, 2026-12-07）

葉書QR → `https://seventhgarden.vercel.app/signifiant/` のゲート実装済み。
- ページ: `public/signifiant/index.html`（コード入力 + 試聴 + ダウンロード）
- 検証/配信 function: `api/sg.js`（コードリスト `api/sg-codes.json`、音源 `api/assets/signifiant.mp3`）
- 権利確認完了まで音源は置かない（function が 503 を返す）。`EVENT_INFO.releaseReady` は false。

## 用意需要的もの（櫻井さん側）
1. 音源ファイル: MP3 320kbps推奨（function配信なので50MB未満）。配置先 `api/assets/signifiant.mp3`。聴く人向けは曲名・アーティスト・ジャケをメタデータ埋込み（ID3／AACタグ）→ Apple Music/iTunes取込時に綺麗表示。WAVはタグ非対応のためDJ向け生版として `api/assets/signifiant.wav` に別置（ページは `&fmt=wav` で配信）
2. ジャケット画像: 1080x1080 JPG → `public/signifiant/jacket.jpg`
3. 曲名・クレジット表記（ページ表示用テキスト）
4. ダウンロードコード: 8文字英数字（例 `SG-A1B2C3`）。販売分に一致するリストを `api/sg-codes.json` へ（現状テスト用の `TEST-DEPLOY` のみ）
5. 葉書印刷文面: QR飛び先 URL（**Hermes推奨＝葉書ごとに個別QR（`?c=`埋め込み）+同じコードをQR下に印刷**。QRスキャン→コード入力なしで即検証・再生。印刷工数が必要な場合のみ共通QR+コード印刷フォールバック（ページは `?c=` 自動検証と手入力両対応）。コードごとに追跡・無効化が可能）
6. QR画像生成: `python scripts/gen_sg_qr.py` → `dist/sg-qr/<code>.png`（1枚1QR、印刷用）

## 動作確認
- `POST /api/sg {"code":"TEST-DEPLOY"}` → 503（音源待ち）＝ゲート動作証左
- `releaseReady: true` + 音源+ジャケ+実コード投入 → 本番でページ公開
