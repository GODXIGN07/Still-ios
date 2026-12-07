# STILL iOS 빌드 준비 프로젝트

이 프로젝트는 기존 STILL 웹 앱을 Capacitor로 감싸고 Codemagic의 macOS 빌드 머신에서 iOS 앱을 빌드하기 위한 준비본입니다.

## 중요
- Codemagic은 ZIP 파일을 직접 빌드하지 않습니다. 이 폴더를 GitHub 저장소에 올린 뒤 Codemagic에 연결해야 합니다.
- 현재 workflow는 Apple 서명 전의 unsigned IPA를 생성합니다.
- unsigned IPA는 아이폰에 바로 설치할 수 없습니다. Windows에서 Sideloadly 등으로 본인의 Apple 계정으로 재서명해야 합니다. 무료 Apple 계정은 설치 앱 수 및 서명 유효기간 제한이 있을 수 있습니다.
- 앱 ID는 `com.still.focus`로 설정되어 있습니다. 다른 앱과 충돌하면 고유한 ID로 바꿔야 합니다.

## GitHub 업로드
1. GitHub에서 새 저장소를 만듭니다.
2. 이 폴더 안의 모든 파일과 폴더를 저장소 루트에 업로드합니다. `codemagic.yaml`이 저장소 최상위에 있어야 합니다.
3. Codemagic에서 Add application → GitHub → 해당 저장소 → Other/Capacitor에 해당하는 프로젝트 유형(목록에 없으면 Other)을 선택합니다.
4. Workflow에서 `still-ios-unsigned`를 실행합니다.
5. 성공하면 Artifacts에서 `STILL-unsigned.ipa`를 내려받습니다.

## Android 테스트 빌드 (APK 직접 설치)
1. Codemagic Workflow에서 **`still-android-debug`** 를 실행합니다.
2. 빌드가 완료되면 Artifacts에서 **`STILL-debug.apk`**(`build/STILL-debug.apk`)를 내려받습니다.
3. 내려받은 APK 파일을 안드로이드 스마트폰으로 옮겨 실행하면 별도 서명 과정 없이 바로 테스트 설치할 수 있습니다. (보안 안내가 뜨면 "출처를 알 수 없는 앱 설치" 권한을 허용해 주세요.)
