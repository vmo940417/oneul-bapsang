#!/bin/bash
# 안드로이드 설치 파일 만들기. 서명 키와 비밀번호는 저장소 밖에 두고 경로만 알려 준다
# ANDROID_HOME=<SDK> KEY=<upload.jks> KEY_PW=<비밀번호 파일> bash android/build.sh
set -euo pipefail
: "${ANDROID_HOME:?}" "${KEY:?}" "${KEY_PW:?}"
cd "$(dirname "$0")"; V=$(node -p "require('./twa-manifest.json').appVersion"); B=$ANDROID_HOME/build-tools/36.1.0
[ -d node_modules ] || npm i --silent --no-audit --no-fund --no-package-lock
rm -rf build; mkdir -p build/project build/out
NODE_USE_ENV_PROXY=1 node generate.js twa-manifest.json build/project
# jcenter는 문을 닫아 Google의 Maven Central 미러로 바꾼다
sed -i "s#jcenter()#maven { url 'https://maven-central.storage-download.googleapis.com/maven2/' }#" build/project/build.gradle
(cd build/project && ./gradlew --no-daemon -q bundleRelease assembleRelease)
O=build/project/app/build/outputs
cp $O/bundle/release/app-release.aab build/out/oneulbapsang-$V.aab
jarsigner -keystore "$KEY" -storepass:file "$KEY_PW" -sigalg SHA256withRSA -digestalg SHA-256 build/out/oneulbapsang-$V.aab upload >/dev/null
$B/zipalign -f -p 4 $O/apk/release/app-release-unsigned.apk build/aligned.apk
$B/apksigner sign --ks "$KEY" --ks-key-alias upload --ks-pass "file:$KEY_PW" --out build/out/oneulbapsang-$V-test.apk build/aligned.apk
ls -l build/out
