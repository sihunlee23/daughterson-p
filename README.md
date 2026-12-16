<div align="center">

# 👵 따라들

**어르신을 위한 AI 에이전트 앱 (MVP)**

![React Native](https://img.shields.io/badge/React_Native-Expo-000020?logo=expo&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white) ![Expo Router](https://img.shields.io/badge/Expo_Router-tabs-000020?logo=expo&logoColor=white)

</div>

---

## ✨ 특징

- **에이전트 허브 · 대화 · 안전 · 설정** 4개 탭 구조 (와이어프레임 v3 기준)
- 에이전트가 행동하기 전 **승인 카드**로 어르신에게 확인 (`ApprovalCard`), 정책 모듈(`src/agent/policy.ts`)로 허용 범위 관리
- 큰 글씨 · 높은 대비의 접근성 중심 테마, **SOS 버튼**
- 현재는 가짜 에이전트(`mockAgent`)로 동작, Claude 연결을 염두에 둔 타입 설계

## 실행

```bash
npm install
npx expo start        # Expo Go 앱으로 QR 스캔
npm run typecheck
```

## 앱으로 설치하기 (EAS Build)

지금 빌드는 가짜 에이전트(mock)로 동작합니다. Claude 연결 전이라 서버 주소·API 키가 필요 없습니다.

```bash
npm install -g eas-cli
eas login                      # Expo 계정 (무료)
eas init                       # 처음 한 번: Expo 프로젝트 연결
eas build -p android --profile preview      # 휴대폰에 바로 설치하는 APK
eas build -p ios --profile preview          # iPhone (Apple 개발자 계정 필요)
```

빌드가 끝나면 나오는 링크/QR을 휴대폰으로 열어 설치합니다. Android는 "출처를 알 수 없는 앱 설치"를 한 번 허용해야 합니다.
스토어 제출용은 `--profile production` (Android는 AAB).

- 앱 ID: `com.ttaradul.app` (Android·iOS 공통)
- 권한: 인터넷만 사용. 마이크·저장소·다른 앱 위에 그리기 권한은 막아 두었습니다.
- 앱 데이터 자동 백업(Android `allowBackup`)은 꺼 두었습니다.

## 구조

- `src/app/` — Expo Router 화면 (`(tabs)/index` 허브, `chat` 대화, `safety` 안심(준비 중), `settings` 설정)
- `src/agent/` — 에이전트 타입, 권한 정책(`policy.ts`), 가짜 에이전트(`mockAgent.ts`)
- `src/state/` — 대화·승인 상태, 글씨 크기 설정
- `src/theme/` — 네이비+코랄 디자인 토큰

## 안전 원칙

- 권한 레벨은 모델이 아니라 앱 정책이 작업 종류로 정합니다. 모르는 작업은 L4.
- L3 이상(예약·주문·결제)은 사람이 화면에서 직접 눌러야만 승인됩니다. 승인 요청은 10분 뒤 만료.
- 승인/거절은 감사 기록(audit)에 남습니다.
- AI·음성 API 키는 앱에 넣지 않습니다. 실제 모델 호출은 백엔드 프록시를 거칩니다(다음 단계).
- 기기에는 글씨 크기 설정만 저장합니다. 대화·개인정보는 저장하지 않습니다.
- 돈 송금 요청은 대신 처리하지 않고 가족 확인을 안내합니다.
