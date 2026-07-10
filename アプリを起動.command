#!/bin/bash
# Medical Device Learning をブラウザで開く起動スクリプト
# このファイルをダブルクリックすると、アプリがブラウザで開きます。

cd "$(dirname "$0")"

echo "Medical Device Learning を起動しています..."
echo "(この黒い画面は閉じずにそのままにしてください。閉じるとアプリが止まります)"
echo ""

if lsof -i :8340 >/dev/null 2>&1; then
  # すでに起動済みならブラウザを開くだけ
  open "http://localhost:8340"
  echo "すでに起動していたので、ブラウザを開きました。この画面は閉じてOKです。"
else
  (sleep 1 && open "http://localhost:8340") &
  python3 -m http.server 8340
fi
