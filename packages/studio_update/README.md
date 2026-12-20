# studio_update

93studio 앱 공용 업데이트 안내. 앱이 켜질 때 버전 파일을 한 번 읽고, 지금 버전이 낮으면 OS 팝업(Android `AlertDialog`, iOS `UIAlertController`)을 띄워 스토어로 보낸다. Flutter가 그리는 화면이 아니라 시스템 팝업이다. 다른 패키지에 기대지 않는다(버전 읽기, 저장, 스토어 열기도 네이티브).

- 지금 버전 < `min`: 닫을 수 없는 안내. "업데이트" 버튼만 있다.
- 지금 버전 < `latest`: "나중에"와 "업데이트". "나중에"를 누르면 3일 동안 묻지 않고, 그 뒤 다시 묻는다. 더 높은 `latest`가 나오면 바로 묻는다.
- 네트워크·데이터가 틀리면 아무것도 하지 않는다. Android, iOS가 아닌 곳(테스트, 데스크톱)에서도 돌지 않는다.
- 문구는 기기 언어가 `languages`에 있으면 그 언어, 없으면 첫 언어(en, ko, ja). 바꾸려면 `texts:`를 넘긴다.

## 버전 파일

`93studio/site/public/app-versions.json`. `site/`에서 `npx vite build`를 하면 `docs/`로 복사되고, `main`에 푸시하면 `https://dev-lesser.github.io/93studio/app-versions.json`에 올라간다.

```json
{"schema": 1, "apps": {"<app>": {"android": {"latest": "1.2.0", "min": "0.0.0", "url": "<스토어 주소>"}, "ios": {...}}}}
```

릴리스할 때: 스토어 검토가 통과해 새 버전이 보이게 된 뒤에 `latest`를 올린다. 먼저 올리면 사용자가 스토어에 가도 업데이트가 없다. 꼭 올려야 하는 버전이 생기면 `min`을 올린다.

주소를 바꿀 때: 각 앱의 설정 파일(Flutter `assets/update.json`, Godot `data/update.json`)을 고친다. 이미 깔린 앱은 옛 주소를 계속 읽는다. 옛 주소를 살려 두거나 같은 파일을 두 곳에 둔다.

## 새 Flutter 앱에 넣기

1. `pubspec.yaml`

   ```yaml
   studio_update:
     git:
       url: https://github.com/dev-Lesser/93studio.git
       path: packages/studio_update
       ref: studio_update-v1.0.0
   ```

2. 설정 파일 `assets/update.json`을 만들고 `pubspec.yaml`의 `flutter: assets:`에 적는다. 주소가 바뀌면 이 파일만 고친다.

   ```json
   {"app": "<app>", "url": "https://dev-lesser.github.io/93studio/app-versions.json", "languages": ["en"]}
   ```

3. `main()`에서 `runApp` 다음에 부른다.

   ```dart
   runApp(const MyApp());
   unawaited(checkForUpdate());
   ```

4. `app-versions.json`에 앱 줄을 더한다.

패키지를 고치면 `version`을 올리고 `studio_update-vX.Y.Z` 태그를 달고 앱들의 `ref`를 올린다.

## Godot 앱

`flickward/game/src/services/update_check.gd`가 같은 파일과 같은 규칙을 쓴다. 새 Godot 앱은 그 파일을 복사하고 앱 이름 상수만 바꾼다.
