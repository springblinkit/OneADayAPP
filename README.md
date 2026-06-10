# One A Day

하루에 한 가지 목표만 정해두고 매일 달성하는 미니멀 트래커.
달력으로 진행률을 보고, 중간에 목표를 바꾸거나 전부 리셋할 수 있어요.

Figma 디자인 "앱 미니멀 클러스터 Blinkkit" / 페이지 "2. One Thing" 기반.

## 주요 기능

- 단 하나의 목표만 설정 (텍스트 + 컬러 5종 중 1)
- 홈에서 큰 원형 버튼을 탭해 오늘 완료/미완료 토글
- 완료 시 선택한 컬러로 원이 채워지며 격려 문구 표시
- 달력에서 월별 완료율과 완료 일자 시각화
- 목표 텍스트 / 컬러 수정, 전 진행기록 리셋
- 데이터는 모두 기기 내 AsyncStorage

## 스택

- React Native 0.81 + Expo SDK 54
- TypeScript (strict)
- expo-router (파일 기반 라우팅)
- Zustand (상태)
- AsyncStorage (로컬 저장)
- react-native-svg (도구 일러스트)
- react-native-reanimated (Done 원 애니메이션)
- expo-haptics

## 디렉토리

```
app/
  _layout.tsx        루트 (hydrate, 라우트 가드)
  goal-setup.tsx     목표 입력 (목표 없을 때 진입)
  edit-goal.tsx      목표 수정 / 리셋 (모달)
  (tabs)/
    _layout.tsx      탭 (Home, Calendar)
    index.tsx        홈 (오늘 Done 토글)
    calendar.tsx     월별 캘린더 + 완료율

src/
  components/        DoneCircle, ColorPicker, GoalHeader, MonthCalendar, ConfirmModal, ToolIllustration, DockTabBar, AdSlot, PrimaryButton
  store/             useAppStore (zustand)
  lib/               storage (AsyncStorage), date (날짜 유틸/달력 그리드)
  theme/             colors (5색 팔레트), typography
  types/             Goal, CompletionMap
```

## 실행

```bash
npm install
npx expo start
```

QR을 Expo Go(iOS/Android)로 스캔하거나 `i` / `a` 로 시뮬레이터 실행.

```bash
npm run typecheck
```

## 데이터 형식

AsyncStorage 키 `@oneaday/state.v1`:

```ts
{
  goal: { text: string; color: GoalColorKey; createdAt: 'yyyy-MM-dd' } | null,
  completed: Record<'yyyy-MM-dd', true>
}
```
