#!/bin/bash
# 앱 사용법 화면 사진(howto/*.webp) 다시 만들기. Pillow 필요, 글꼴은 npm에서 받는다
set -e
cd "$(dirname "$0")/.."; mkdir -p out/pret
[ -d out/pret/package ] || (cd out/pret && npm pack --silent pretendard@1.3.9 >/dev/null && tar xzf pretendard-1.3.9.tgz)
node tools/howto.js
python3 - <<'P'
from PIL import Image;import glob,os
for f in sorted(glob.glob('out/hw/*.png')):
    Image.open(f).convert('RGB').resize((540,1169),Image.LANCZOS).save('../howto/'+os.path.basename(f)[:-4]+'.webp',quality=82)
P
