# 안드로이드 설치 파일

웹 앱(https://vmo940417.github.io/oneul-bapsang/)을 그대로 여는 앱입니다. 화면이나 추천을 고칠 때는 웹만 올리면 되고, 설치 파일은 다시 만들지 않아도 됩니다.
아이콘, 앱 이름, 바로가기를 바꿀 때만 다시 만듭니다.

- 패키지 이름: `io.github.vmo940417.oneulbapsang` (스토어에 올린 뒤에는 바꿀 수 없음)
- 다시 올릴 때는 `twa-manifest.json`의 `appVersionCode`를 1씩 올리고 `appVersion`도 바꿉니다.
- 필요한 것: Node.js, JDK 17 이상, Android SDK(platform 36, build-tools 36.1.0)

```
ANDROID_HOME=<SDK> KEY=<upload.jks> KEY_PW=<비밀번호 파일> bash android/build.sh
```

**서명 키(`upload.jks`)와 비밀번호는 절대 이 저장소에 올리지 마세요.** 공개 저장소입니다.

주소 인증 파일은 `vmo940417.github.io` 저장소의 `.well-known/assetlinks.json`에 있습니다. Play Console에 앱을 올린 뒤에는 Play가 만든 앱 서명 키의 SHA-256 지문도 추가해야 주소창이 보이지 않습니다.
