#!/usr/bin/env bash
# Самостоятельный хостинг библиотек: после запуска сайт не обращается к cdnjs (только к Google Fonts).
# Запуск из корня проекта:  bash scripts/vendor.sh
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p vendor
B=https://cdnjs.cloudflare.com/ajax/libs
curl -fsSL "$B/react/18.2.0/umd/react.production.min.js"     -o vendor/react.production.min.js
curl -fsSL "$B/react-dom/18.2.0/umd/react-dom.production.min.js" -o vendor/react-dom.production.min.js
curl -fsSL "$B/three.js/r128/three.min.js"                    -o vendor/three.min.js
curl -fsSL "$B/gsap/3.12.2/gsap.min.js"                       -o vendor/gsap.min.js
curl -fsSL "$B/gsap/3.12.2/ScrollTrigger.min.js"              -o vendor/ScrollTrigger.min.js
sed -i.bak \
  -e "s#$B/react/18.2.0/umd/#vendor/#" \
  -e "s#$B/react-dom/18.2.0/umd/#vendor/#" \
  -e "s#$B/three.js/r128/#vendor/#" \
  -e "s#$B/gsap/3.12.2/#vendor/#g" \
  -e "s# https://cdnjs.cloudflare.com##" index.html
rm -f index.html.bak
echo "Готово. Контрольные суммы:"; sha256sum vendor/*
echo "Проверьте сайт локально и закоммитьте папку vendor/."
