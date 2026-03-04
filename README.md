# 🚀 Modern React Todo App (v2.0)

React, TypeScript, Vite, 그리고 Tailwind CSS를 기반으로 제작된 모던하고 인터랙티브한 일정 관리 애플리케이션입니다.
다크 모드, 드래그 앤 드롭을 통한 순서 변경, 그리고 부드러운 애니메이션 효과를 지원합니다.

## ✨ 주요 기능 (Features)

- **강력한 CRUD**: 할 일 추가, 더블클릭 및 버튼을 통한 다이렉트 텍스트 수정, 완료 처리, 단위 삭제 기능.
- **다크 모드 지원 (Dark Mode)**: 시스템 설정 동기화 및 달/해 모양의 수동 토글 버튼 지원. (Tailwind CSS v4 기반)
- **드래그 앤 드롭 (Drag & Drop)**: `@dnd-kit`을 활용한 자유로운 항목 순서 변경. 드래그 시 항목이 시각적으로 떠오르는 `DragOverlay` 지원.
- **애니메이션 및 인터랙션 (Animations)**: `framer-motion`을 활용한 부드러운 항목 추가/제거 트랜지션 및 상태 토글 효과 적용.
- **데이터 보존 (LocalStorage)**: 별도 DB 없이 브라우저 내부에 데이터를 자동 저장하여 탭을 끄거나 새로고침해도 데이터 유지.
- **접근성(a11y)**: 스크린 리더 환경에 대비한 `aria-label` 전면 적용.
- **반응형 UI**: 모바일 환경에서도 가독성을 해치지 않는 Card 레이아웃 구조 채택.

## 🛠 기술 스택 (Tech Stack)

### Core
- **Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)

### Libraries
- **Animations**: `framer-motion`
- **Drag & Drop**: `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`

### Testing
- **Test Runner**: Vitest
- **Testing Tools**: React Testing Library, JSDOM

## 📂 프로젝트 구조 (Folder Structure)

```text
src/
├── components/
│   └── SortableTodoItem.tsx   # DND 적용 및 개별 Todo 아이템 UI 컴포넌트
├── hooks/
│   ├── useTodos.ts            # Todo CRUD 핵심 로직 및 LocalStorage 동기화 훅
│   └── useFilter.ts           # 검색 및 정렬 기능을 위한 필터링 훅 (진행중)
├── App.tsx                    # 메인 레이아웃 및 상태 통합 앱 컨테이너
├── App.test.tsx               # 유닛 테스트 코드
├── index.css                  # Tailwind CSS 초기화 및 Dark Mode 룰 설정
└── main.tsx                   # React 진입점
```

## 🚀 실행 방법 (Getting Started)

### 1. 패키지 설치
이 프로젝트를 처음 클론(Clone) 받거나 다운로드 한 뒤, 아래 명령어로 필요한 패키지들을 설치하세요.
(현재 PC 환경에 최신 버전의 **Node.js**가 설치되어 있어야 합니다)

```bash
npm install
```

### 2. 로컬 개발 서버 실행
설치가 완료되면 개발 서버를 실행시킵니다.
```bash
npm run dev
```
이후 명령어 창에 뜨는 URL (일반적으로 `http://localhost:5173`) 접속 시 결과물을 확인하실 수 있습니다!

### 3. 테스트 코드 실행
Vitest를 활용하여 작성된 컴포넌트 유닛 테스트를 즉시 검증할 수 있습니다.
```bash
npm run test
```

## 📝 개발자 규칙 및 컨벤션
- **TypeScript**: `any` 타입 사용을 지양하고 엄격한 인터페이스(interface) 기반 타입을 부여합니다.
- **주석 및 문서화**: 모든 로직과 주석은 기능 단위로 한국어로 작성하여 유지보수성을 극대화합니다.
