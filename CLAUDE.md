# ESG AI Knowledge Platform — Prototype

## 프로젝트 개요

ESG AI Knowledge Platform의 데모용 HTML 프로토타입. "Claude 프로젝트 팀 버전 + 온톨로지 강화" 컨셉을 3개 화면으로 시각화한다. 실제 백엔드/API 없이 mock 데이터만으로 작동하며, NC AI 챌린지 제안서 및 한화시스템 미팅 데모 자료로 활용한다.

**3개 화면**: Library(`/`, `/library`) | Upload(`/upload`) | Detail(`/documents/:id`)

**핵심 메시지**:
1. Claude 프로젝트 팀 버전처럼 파일을 모으고 AI가 이해하는 경험
2. Claude 프로젝트에는 없는 '파일 간 관계'를 온톨로지로 자동 추출
3. 어떤 도메인 문서든 올리면 그 도메인 지식이 자동으로 쌓이는 시스템

---

## 기술 스택 (확정, 변경 금지)

| 영역 | 선택 | 비고 |
|---|---|---|
| 빌드 | Vite | |
| 프레임워크 | React 18 | |
| 언어 | **JavaScript** | TypeScript 절대 사용 금지 |
| 스타일 | Tailwind CSS 3 | |
| UI 컴포넌트 | shadcn/ui | 수동 복사 방식, CLI 미사용 |
| 아이콘 | lucide-react | |
| 라우팅 | react-router-dom | |
| 상태 관리 | useState + useContext | 외부 라이브러리 금지 |
| 유틸리티 | clsx, tailwind-merge, class-variance-authority | |

---

## 폴더 구조

```
esg-knowledge-prototype/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui 컴포넌트만
│   │   ├── layout/          # Header, Sidebar
│   │   ├── library/         # Screen A 전용 컴포넌트
│   │   ├── upload/          # Screen B 전용 컴포넌트
│   │   └── detail/          # Screen C 전용 컴포넌트
│   ├── data/
│   │   └── mock.json        # 유일한 데이터 소스
│   ├── lib/
│   │   └── utils.js         # cn() 유틸리티
│   ├── pages/
│   │   ├── LibraryPage.jsx
│   │   ├── UploadPage.jsx
│   │   └── DetailPage.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 코딩 규칙

- **JavaScript만** 사용. 파일 확장자는 `.js` 또는 `.jsx`. `.ts`, `.tsx` 파일 생성 금지
- PropTypes 사용 안 함
- 컴포넌트는 **함수형 컴포넌트 + export default**
- CSS는 **Tailwind 유틸리티 클래스만** 사용. 인라인 style 객체, CSS 모듈, styled-components 금지
- 색상은 디자인 토큰만 사용 (아래 디자인 시스템 참조)
- 모든 데이터는 `src/data/mock.json`에서 import. 컴포넌트 내 하드코딩 금지
- 한국어 UI 텍스트 사용 (라벨, 버튼, 설명 등)

---

## 디자인 시스템

### 컬러

| 용도 | Tailwind 클래스 |
|---|---|
| Primary (텍스트/배경) | `text-slate-900`, `bg-slate-900` |
| Accent (강조) | `text-blue-600`, `bg-blue-600` |
| Background | `bg-white` |
| Surface | `bg-slate-50` |
| Border | `border-slate-200` |
| Text Secondary | `text-slate-600` |
| Text Muted | `text-slate-400` |
| Success | `bg-emerald-50 text-emerald-700` |
| Warning | `bg-amber-50 text-amber-700` |
| Danger | `bg-red-50 text-red-700` |

### 타이포그래피

| 용도 | Tailwind |
|---|---|
| 페이지 제목 | `text-2xl font-semibold` |
| 섹션 제목 | `text-lg font-semibold` |
| 카드 제목 | `text-base font-medium` |
| 본문 | `text-sm` |
| 캡션 | `text-xs text-slate-500` |

### 간격

- 카드 내부: `p-4`
- 섹션 간: `mb-6`
- 카드 간: `gap-4`
- 아이콘과 텍스트: `gap-2`

### 뱃지 스타일

| 종류 | 클래스 |
|---|---|
| 태그 | `bg-slate-100 text-slate-700 text-xs px-2 py-0.5 rounded-md` |
| Active 상태 | `bg-emerald-50 text-emerald-700` |
| Archived 상태 | `bg-slate-100 text-slate-600` |
| Expired 상태 | `bg-amber-50 text-amber-700` |
| 표준 뱃지 | `bg-blue-50 text-blue-700 font-medium` |

### 파일 타입 아이콘 색상

| 타입 | 색상 |
|---|---|
| PDF | `text-red-500` |
| DOCX | `text-blue-500` |
| XLSX | `text-emerald-500` |
| PPTX | `text-orange-500` |
| TXT | `text-slate-400` |

---

## Mock 데이터 규칙

- 단일 소스: `src/data/mock.json`
- 스키마: `{ categories[], documents[], concepts[], current_user }`
- 목표 규모: 문서 15개, 개념 30개
- 현실성: ESG 실무자가 "우리 문서랑 똑같네" 할 수준
- 업로드 시뮬레이션: mock.json의 데이터를 "새로 분석된 결과"처럼 보여줌 (실제 파싱 없음)

---

## 금지 목록

- 실제 API 호출 코드 작성
- TypeScript 사용 (.ts, .tsx)
- 외부 상태 관리 라이브러리 (Redux, Zustand, Recoil 등)
- styled-components, CSS modules, emotion
- mock.json 외 별도 데이터 파일 생성
- 로그인/인증/권한 관련 코드
- 테스트 코드
- package.json에 명시되지 않은 npm 패키지 추가 (필요 시 반드시 확인)
- 관리자 대시보드, Chat UI, Agent 실행 UI

---

## 커밋 컨벤션

```
Setup: 프로젝트 초기화, 기반 설정
Data: mock.json 관련
Screen A: Document Library 관련
Screen B: Upload Flow 관련
Screen C: Document Detail 관련
Polish: 디자인 다듬기, 애니메이션
Deploy: 빌드, 배포 관련
```

---

## 개발 참조 문서

- `ESG_Knowledge_Prototype_개발계획_v1.0.md` — 전체 개발 계획, 화면 명세, 데모 시나리오
- `.claude/agents/` — 화면별/기능별 세부 구현 가이드
