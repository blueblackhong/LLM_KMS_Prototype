# ESG AI Knowledge Platform — 사용자 파일관리 프로토타입 개발 계획

**문서 버전:** v1.0
**작성일:** 2026년 4월
**작성자:** 한국ESG데이터
**대상:** 마스터 (Director PM) 직접 개발용

---

## 1. 문서 개요

### 1.1 목적

본 문서는 "Claude 프로젝트 팀 버전 + 온톨로지 강화" 제품 컨셉을 실제 작동하는 HTML 프로토타입으로 구현하기 위한 개발 계획이다. 마스터가 직접 개발하여 개발팀에게 "이런 제품을 만들자"는 방향을 시각적으로 명확히 전달하고, NC AI 챌린지 제안서 및 한화시스템 정선원 팀장 미팅에 데모 자료로 활용하는 것이 목표다.

### 1.2 프로토타입이 하는 것 / 하지 않는 것

**하는 것**

- 3개 핵심 화면(Library / Upload / Detail)을 실제 클릭 가능한 HTML로 구현
- ESG 시나리오 기반 mock 데이터로 "진짜 작동하는 것처럼" 보이게 함
- 김대리 페르소나의 하루 시나리오를 처음부터 끝까지 데모 가능
- 개발팀이 화면만 보고 백엔드 요구사항을 추론할 수 있는 수준의 디테일

**하지 않는 것**

- 실제 PostgreSQL 연동
- 실제 LLM API 호출
- 실제 파일 파싱
- 로그인/권한/멀티 사용자 시스템
- 관리자 대시보드, Chat UI, Agent 실행 UI (이번 스코프 외)

### 1.3 참조 문서

- AI Knowledge Platform Phase 1 MVP PRD v1.1
- 온톨로지 구현 기술 노트 v1.0
- AI Knowledge Platform 개념수준 요구사항 정의서 v0.2

---

## 2. 목표 및 성공 기준

### 2.1 성공 기준

| 지표 | 목표 | 확인 방법 |
|---|---|---|
| 데모 소요 시간 | 김대리 시나리오 끝까지 3분 이내 | 화면 녹화 |
| 개발팀 이해도 | 화면 본 후 "뭘 만들어야 할지" 질문 없이 바로 설계 착수 가능 | 내부 리뷰 |
| 외부 공유 가능성 | 공개 URL로 누구든 즉시 접근 가능 | Vercel 배포 |
| 시각적 완성도 | "그림"이 아닌 "작동하는 앱"으로 보임 | 정선원 팀장 1차 반응 |
| 프로토타입-실제 간극 | 실제 개발 시 shadcn/ui 그대로 재사용 가능 | 개발팀 확인 |

### 2.2 핵심 메시지 (화면이 전달해야 할 것)

프로토타입이 말해야 하는 문장은 딱 3개다.

1. "Claude 프로젝트 팀 버전처럼 파일을 모으고 AI가 이해하는 경험"
2. "Claude 프로젝트에는 없는 '파일 간 관계'를 온톨로지로 자동 추출"
3. "ESG뿐 아니라 어떤 도메인 문서든 올리면 그 도메인 지식이 자동으로 쌓이는 시스템"

이 3개 문장이 화면에서 자연스럽게 느껴지지 않으면 실패다.

---

## 3. 스코프 (3개 화면 확정)

### 3.1 포함

| ID | 화면명 | 핵심 역할 |
|---|---|---|
| **Screen A** | Document Library | 하루의 시작 화면, 팀 단위 지식 저장소 느낌 |
| **Screen B** | Upload Flow | Magic Moment #1 — AI 온톨로지 자동 추출 체험 |
| **Screen C** | Document Detail | Magic Moment #2 — 문서가 지식망의 일부임을 보여줌 |

### 3.2 제외 (v2 이후 고려)

- AI Chat 화면
- Agent 실행 화면
- 운영 대시보드
- 온톨로지 그래프 뷰어 (시간 남으면 추가)
- 사용자 관리, 권한 설정
- 실제 로그인 화면 (상단에 "김대리" 고정 표시로 대체)

---

## 4. 기술 스택

### 4.1 확정 스택

| 영역 | 선택 | 이유 |
|---|---|---|
| 빌드 도구 | Vite | 빠른 dev 서버, 최소 설정 |
| 프레임워크 | React 18 | shadcn/ui 호환, 생태계 |
| 언어 | JavaScript (TypeScript X) | 학습 곡선 최소화 |
| 스타일 | Tailwind CSS | shadcn/ui 전제 조건 |
| UI 컴포넌트 | shadcn/ui | 프로덕션 품질, 복사 방식 |
| 아이콘 | lucide-react | shadcn/ui 기본 |
| 라우팅 | react-router-dom | 3개 화면 연결 |
| 상태 관리 | React useState + useContext | 단순, 추가 라이브러리 불필요 |
| 배포 | Vercel | GitHub 연동 자동 배포 |
| 개발 보조 | Claude Code | 코드 생성 및 디버깅 |

### 4.2 TypeScript 안 쓰는 이유

프로토타입이고, 마스터가 직접 개발하며, Claude Code가 타입 없이도 충분히 정확한 코드를 생성한다. TypeScript를 추가하면 학습 부담과 빌드 에러 디버깅 시간이 늘어난다. 실제 개발팀이 나중에 이 프로토타입을 참고해서 제품을 만들 때 TypeScript로 재작성하면 된다.

---

## 5. 프로젝트 셋업

### 5.1 사전 준비

```bash
# Node.js 20+ 설치 확인
node --version  # v20.x.x 이상이어야 함

# 없으면 https://nodejs.org 에서 LTS 설치
```

### 5.2 프로젝트 초기화

```bash
# 작업 폴더로 이동
cd ~/projects  # 또는 원하는 위치

# Vite로 React 프로젝트 생성
npm create vite@latest esg-knowledge-prototype -- --template react
cd esg-knowledge-prototype

# 기본 의존성 설치
npm install

# 라우터 설치
npm install react-router-dom

# Tailwind CSS 설치
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p

# 아이콘
npm install lucide-react

# shadcn/ui 준비용
npm install clsx tailwind-merge class-variance-authority
```

### 5.3 Tailwind 설정

`tailwind.config.js` 내용 교체:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(214.3 31.8% 91.4%)",
        background: "hsl(0 0% 100%)",
        foreground: "hsl(222.2 84% 4.9%)",
        primary: {
          DEFAULT: "hsl(222.2 47.4% 11.2%)",
          foreground: "hsl(210 40% 98%)",
        },
        secondary: {
          DEFAULT: "hsl(210 40% 96.1%)",
          foreground: "hsl(222.2 47.4% 11.2%)",
        },
        muted: {
          DEFAULT: "hsl(210 40% 96.1%)",
          foreground: "hsl(215.4 16.3% 46.9%)",
        },
        accent: {
          DEFAULT: "hsl(210 40% 96.1%)",
          foreground: "hsl(222.2 47.4% 11.2%)",
        },
      },
    },
  },
  plugins: [],
};
```

`src/index.css` 상단에 추가:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Pretendard",
    "Noto Sans KR", sans-serif;
}
```

### 5.4 shadcn/ui 컴포넌트 설치

```bash
# shadcn CLI 없이 수동 복사 방식 사용 (더 간단)
# 필요한 컴포넌트들을 src/components/ui/ 에 직접 생성

# Claude Code에게 이렇게 요청:
# "shadcn/ui의 button, card, badge, input, dialog, tabs, 
#  scroll-area, separator 컴포넌트를 src/components/ui/ 에 만들어줘"
```

### 5.5 폴더 구조

```
esg-knowledge-prototype/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui 컴포넌트
│   │   ├── layout/          # Header, Sidebar
│   │   ├── library/         # Library 화면 컴포넌트
│   │   ├── upload/          # Upload 화면 컴포넌트
│   │   └── detail/          # Detail 화면 컴포넌트
│   ├── data/
│   │   └── mock.json        # 모든 mock 데이터
│   ├── pages/
│   │   ├── LibraryPage.jsx
│   │   ├── UploadPage.jsx
│   │   └── DetailPage.jsx
│   ├── App.jsx              # 라우팅
│   └── main.jsx
├── index.html
├── tailwind.config.js
└── package.json
```

---

## 6. Mock 데이터 설계

### 6.1 원칙

- **실무자가 "어, 우리 문서랑 똑같네" 할 수준의 현실성**
- 한화시스템 ESG팀의 실제 업무 맥락을 반영
- 박준기 님 자산의 일부(KCGS, GRI 몇 개)를 샘플로 포함
- 단일 파일 `src/data/mock.json` 에 모든 데이터 집중

### 6.2 mock.json 구조 예시

```json
{
  "categories": [
    {
      "id": "cat-env",
      "name": "환경 (E)",
      "children": [
        { "id": "cat-env-climate", "name": "기후변화 대응", "parent": "cat-env" },
        { "id": "cat-env-emission", "name": "온실가스 배출", "parent": "cat-env" },
        { "id": "cat-env-energy", "name": "에너지 관리", "parent": "cat-env" }
      ]
    },
    {
      "id": "cat-soc",
      "name": "사회 (S)",
      "children": [
        { "id": "cat-soc-hr", "name": "인권 및 노동", "parent": "cat-soc" },
        { "id": "cat-soc-safety", "name": "안전보건", "parent": "cat-soc" }
      ]
    },
    {
      "id": "cat-gov",
      "name": "지배구조 (G)",
      "children": [
        { "id": "cat-gov-board", "name": "이사회 운영", "parent": "cat-gov" },
        { "id": "cat-gov-ethics", "name": "윤리경영", "parent": "cat-gov" }
      ]
    },
    {
      "id": "cat-std",
      "name": "표준 및 평가 기준",
      "children": [
        { "id": "cat-std-gri", "name": "GRI", "parent": "cat-std" },
        { "id": "cat-std-kcgs", "name": "KCGS", "parent": "cat-std" },
        { "id": "cat-std-tcfd", "name": "TCFD", "parent": "cat-std" }
      ]
    }
  ],
  "documents": [
    {
      "id": "doc-001",
      "title": "한화시스템 지속가능경영보고서 2024 초안 v3.docx",
      "type": "docx",
      "size_kb": 4820,
      "tokens": 48500,
      "category_id": "cat-env-climate",
      "tags": ["SR2024", "초안", "환경"],
      "status": "Active",
      "version": 3,
      "uploaded_by": "김대리",
      "uploaded_at": "2026-04-05",
      "updated_at": "2026-04-08",
      "summary": "2024년 한화시스템 지속가능경영 활동의 주요 성과와 ESG 전략 방향을 담은 보고서 초안. 기후변화 대응, 공급망 관리, 인권 정책 등 10개 중대 주제를 다루며, GRI Standards와 ESRS 기준을 동시 적용하여 작성됨.",
      "keywords": ["지속가능경영", "ESG 전략", "기후변화 대응", "공급망", "이사회"],
      "answerable_questions": [
        "2024년 온실가스 배출 감축 목표는 얼마인가?",
        "중대성 평가 결과 도출된 핵심 주제는 무엇인가?",
        "이사회 ESG 거버넌스 체계는 어떻게 구성되어 있는가?"
      ],
      "concepts": [
        { "id": "con-climate", "name": "기후변화 대응", "relevance": 0.95 },
        { "id": "con-ghg", "name": "온실가스 배출", "relevance": 0.88 },
        { "id": "con-board", "name": "이사회 거버넌스", "relevance": 0.82 }
      ],
      "standards": [
        { "name": "GRI", "code": "305" },
        { "name": "ESRS", "code": "E1" },
        { "name": "TCFD", "code": "Metrics and Targets" }
      ],
      "related_documents": [
        { "id": "doc-002", "relation": "REFERENCES", "label": "기반 자료로 참조" },
        { "id": "doc-003", "relation": "VERSION_OF", "label": "이전 버전" }
      ]
    },
    {
      "id": "doc-002",
      "title": "KCGS 2024 ESG 평가기준서.pdf",
      "type": "pdf",
      "size_kb": 12400,
      "tokens": 125000,
      "category_id": "cat-std-kcgs",
      "tags": ["KCGS", "평가기준", "공식문서"],
      "status": "Active",
      "version": 1,
      "uploaded_by": "박과장",
      "uploaded_at": "2026-03-15",
      "updated_at": "2026-03-15",
      "summary": "한국ESG기준원(KCGS)이 2024년에 발표한 ESG 평가 기준서. E 68개, S 35개, G 72개 총 175개 평가 항목으로 구성되며, 각 항목별 배점과 평가 방법이 명시되어 있음.",
      "keywords": ["KCGS", "ESG 평가", "평가기준", "175개 항목"],
      "answerable_questions": [
        "KCGS 환경(E) 영역의 평가 항목은 몇 개인가?",
        "기후변화 대응 항목의 배점은 얼마인가?"
      ],
      "concepts": [
        { "id": "con-climate", "name": "기후변화 대응", "relevance": 0.75 },
        { "id": "con-ghg", "name": "온실가스 배출", "relevance": 0.72 },
        { "id": "con-ethics", "name": "윤리경영", "relevance": 0.68 }
      ],
      "standards": [
        { "name": "KCGS", "code": "E/S/G 전체" }
      ],
      "related_documents": []
    },
    {
      "id": "doc-003",
      "title": "한화시스템 지속가능경영보고서 2023.pdf",
      "type": "pdf",
      "size_kb": 8900,
      "tokens": 95000,
      "category_id": "cat-env-climate",
      "tags": ["SR2023", "공식발행"],
      "status": "Archived",
      "version": 1,
      "uploaded_by": "이사원",
      "uploaded_at": "2025-06-20",
      "updated_at": "2026-04-01",
      "summary": "2023년 한화시스템 지속가능경영보고서 최종 발행본. 2024년 SR 작성 시 참조 자료로 활용됨.",
      "keywords": ["SR2023", "지속가능경영", "발행본"],
      "concepts": [
        { "id": "con-climate", "name": "기후변화 대응", "relevance": 0.85 },
        { "id": "con-board", "name": "이사회 거버넌스", "relevance": 0.78 }
      ],
      "standards": [
        { "name": "GRI", "code": "Universal" }
      ],
      "related_documents": [
        { "id": "doc-001", "relation": "SUPERSEDED_BY", "label": "2024년 버전으로 대체" }
      ]
    },
    {
      "id": "doc-004",
      "title": "2024 환경경영 정책 v2.docx",
      "type": "docx",
      "size_kb": 780,
      "tokens": 12000,
      "category_id": "cat-env-climate",
      "tags": ["정책", "환경", "내부문서"],
      "status": "Active",
      "version": 2,
      "uploaded_by": "김대리",
      "uploaded_at": "2026-02-10",
      "updated_at": "2026-02-10",
      "summary": "한화시스템 환경경영 정책 문서. 온실가스 감축 목표, Scope 1/2/3 관리 방안, RE100 추진 계획 등을 담고 있음.",
      "keywords": ["환경정책", "RE100", "Scope 배출"],
      "concepts": [
        { "id": "con-climate", "name": "기후변화 대응", "relevance": 0.92 },
        { "id": "con-ghg", "name": "온실가스 배출", "relevance": 0.95 }
      ],
      "standards": [
        { "name": "ISO", "code": "14001" }
      ],
      "related_documents": []
    },
    {
      "id": "doc-005",
      "title": "이사회 운영규정 2024 개정본.docx",
      "type": "docx",
      "size_kb": 450,
      "tokens": 8500,
      "category_id": "cat-gov-board",
      "tags": ["규정", "이사회", "지배구조"],
      "status": "Active",
      "version": 1,
      "uploaded_by": "박과장",
      "uploaded_at": "2026-01-20",
      "updated_at": "2026-01-20",
      "summary": "한화시스템 이사회 운영규정. 이사회 구성, 사외이사 비율, 위원회 운영 체계를 규정함.",
      "keywords": ["이사회", "사외이사", "거버넌스"],
      "concepts": [
        { "id": "con-board", "name": "이사회 거버넌스", "relevance": 0.98 }
      ],
      "standards": [
        { "name": "KCGS", "code": "G-19" }
      ],
      "related_documents": []
    }
  ],
  "concepts": [
    {
      "id": "con-climate",
      "name": "기후변화 대응",
      "description": "기후변화 리스크와 기회에 대한 기업의 대응 전략 및 이행 활동",
      "aliases": ["기후 리스크 관리", "climate change response", "기후위기 대응"],
      "standards_mapped": ["GRI 305", "ESRS E1", "TCFD", "KCGS E-19"],
      "document_count": 4
    },
    {
      "id": "con-ghg",
      "name": "온실가스 배출",
      "description": "Scope 1, 2, 3 온실가스 배출량 산정 및 감축 활동",
      "aliases": ["GHG", "탄소 배출", "CO2 배출"],
      "standards_mapped": ["GRI 305-1", "GRI 305-2", "GRI 305-3"],
      "document_count": 3
    },
    {
      "id": "con-board",
      "name": "이사회 거버넌스",
      "description": "이사회 구성, 독립성, 운영 체계",
      "aliases": ["이사회 운영", "board governance"],
      "standards_mapped": ["KCGS G-19", "GRI 2-9"],
      "document_count": 2
    },
    {
      "id": "con-ethics",
      "name": "윤리경영",
      "description": "윤리 경영 정책 및 부패 방지 체계",
      "aliases": ["부패 방지", "compliance"],
      "standards_mapped": ["GRI 205", "KCGS G-41"],
      "document_count": 1
    }
  ],
  "current_user": {
    "name": "김대리",
    "team": "ESG팀",
    "company": "한화시스템"
  }
}
```

**mock.json은 위 구조로 15개 문서 + 30개 개념 정도까지 확장한다.** 5~7일 안에 실제 ESG 문서명을 더 리서치해서 채우면 된다. 나머지 10개 문서는 "TCFD 2023 보고서.pdf", "공급망 실사 가이드.pdf", "인권영향평가 결과서 2024.docx", "안전보건 중장기 로드맵.pptx" 등으로 채운다.

---

## 7. 화면별 상세 명세

### 7.1 Screen A — Document Library

**URL:** `/` 또는 `/library`

**레이아웃 구조**

```
┌─────────────────────────────────────────────────────────────┐
│ Header: 로고 | 검색바 | "김대리" 아바타                        │
├──────────┬──────────────────────────────────────────────────┤
│          │ 상단 툴바: [+ 업로드] [필터 칩들] [정렬]           │
│ 카테고리 ├──────────────────────────────────────────────────┤
│ 트리     │                                                  │
│          │ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐     │
│ - 환경   │ │ 문서   │ │ 문서   │ │ 문서   │ │ 문서   │     │
│   기후   │ │ 카드   │ │ 카드   │ │ 카드   │ │ 카드   │     │
│   배출   │ └────────┘ └────────┘ └────────┘ └────────┘     │
│ - 사회   │                                                  │
│ - 지배   │ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐     │
│ - 표준   │ │ ...    │ │ ...    │ │ ...    │ │ ...    │     │
│          │ └────────┘ └────────┘ └────────┘ └────────┘     │
└──────────┴──────────────────────────────────────────────────┘
```

**상세 스펙**

- **Header**: 왼쪽에 로고 "ESG Knowledge" + 가운데 검색바 (placeholder: "문서, 개념, 태그로 검색") + 오른쪽에 김대리 아바타 (이니셜 원)
- **Sidebar 카테고리 트리**: mock.json의 categories를 재귀적으로 렌더링. 펼치기/접기 가능. 선택 시 해당 카테고리 문서만 필터. 각 카테고리 옆에 문서 개수 뱃지
- **상단 툴바**: "+ 업로드" 버튼 (primary), 필터 칩("내 업로드", "이번 주", "KCGS 관련", "초안"), 정렬 드롭다운 (최신순/이름순/크기순)
- **문서 카드 그리드**: 4열 반응형 그리드 (모바일 1열, 태블릿 2열)
  - 카드 상단: 파일 타입 아이콘 (PDF 빨강, DOCX 파랑, XLSX 초록) + 상태 뱃지
  - 카드 본문: 제목 (2줄 말줄임), AI 요약 (3줄 말줄임, 회색 텍스트)
  - 카드 하단: 태그 뱃지 (최대 3개), 버전 "v3", 업로드일
  - 호버 시 살짝 떠오르는 shadow + 클릭 커서
  - 클릭 시 → Screen C (Detail)로 이동

**핵심 인터랙션**

- 상단 "+ 업로드" → Screen B로 이동
- 카드 클릭 → Screen C로 이동
- 카테고리 클릭 → 필터 적용 (mock에서는 URL 파라미터로)
- 필터 칩 토글 → 클라이언트 사이드 필터링

**시각적 차별 포인트**

- 카드 좌측 상단에 "📎 3 연관 문서" 또는 "🔗 GRI·ESRS 매핑됨" 같은 **온톨로지 힌트 뱃지**를 작게 표시. 이게 Claude 프로젝트와의 차이를 은연중에 드러내는 장치

### 7.2 Screen B — Upload Flow (Magic Moment #1)

**URL:** `/upload`

**Phase 1: 드래그앤드롭 존**

```
┌─────────────────────────────────────────────────────────────┐
│ < 라이브러리로 돌아가기                                       │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│          ┌──────────────────────────────────┐               │
│          │                                  │               │
│          │      📁                          │               │
│          │   파일을 여기에 드롭하거나       │               │
│          │      [파일 선택]                  │               │
│          │                                  │               │
│          │   PDF, DOCX, XLSX, TXT 지원      │               │
│          │   최대 50MB                       │               │
│          └──────────────────────────────────┘               │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Phase 2: 분석 중 (2~3초 페이크)**

드롭하자마자 화면이 전환되면서 스피너와 함께 다음 텍스트가 순차 표시:
- "📄 파일 읽는 중..."
- "🔍 내용 분석 중..."
- "🧠 개념 추출 중..."
- "🔗 기존 지식과 연결 중..."
- "✨ 완료!"

각 단계 사이 500ms 간격. 총 2.5초.

**Phase 3: 분석 결과 패널 (Magic Moment)**

```
┌─────────────────────────────────────────────────────────────┐
│ < 라이브러리로 돌아가기                                       │
├──────────────────────────┬──────────────────────────────────┤
│                          │                                  │
│ [파일 썸네일]            │ 🧠 AI가 이해한 내용               │
│                          │ ─────────────────                │
│ SR 2024 초안 v4.docx     │ 요약: 2024년 한화시스템 지속가능 │
│                          │ 경영 활동의 주요 성과와 ESG...    │
│ 크기: 4.8 MB             │                                  │
│ 페이지: 120              │ 키워드: [지속가능경영] [ESG 전략]│
│ 추정 토큰: 48,500        │ [기후변화 대응] [공급망]         │
│                          │                                  │
│ 카테고리: [환경 ▼]       │ 이 문서로 답할 수 있는 질문:     │
│                          │ · 2024년 온실가스 감축 목표는?   │
│ 태그: [+ 추가]           │ · 중대성 평가 핵심 주제는?       │
│   SR2024 ×  초안 ×       │ · 이사회 ESG 거버넌스 체계는?    │
│                          │                                  │
│                          │ ─────────────────                │
│                          │                                  │
│                          │ 🔗 자동 감지된 개념              │
│                          │ ─────────────────                │
│                          │                                  │
│                          │ ┌──────────────────────────────┐│
│                          │ │ 기후변화 대응      95% ███   ││
│                          │ │ GRI 305, ESRS E1 매핑       ││
│                          │ └──────────────────────────────┘│
│                          │                                  │
│                          │ ┌──────────────────────────────┐│
│                          │ │ 온실가스 배출      88% ██▓   ││
│                          │ │ GRI 305-1, 305-2, 305-3 매핑││
│                          │ └──────────────────────────────┘│
│                          │                                  │
│                          │ ┌──────────────────────────────┐│
│                          │ │ 이사회 거버넌스    82% ██▒   ││
│                          │ │ KCGS G-19, GRI 2-9 매핑     ││
│                          │ └──────────────────────────────┘│
│                          │                                  │
│                          │ [+ 개념 수동 추가]               │
│                          │                                  │
│                          │ ─────────────────                │
│                          │                                  │
│                          │ 📎 관련 기존 문서                │
│                          │ ─────────────────                │
│                          │                                  │
│                          │ ┌──────────────────────────────┐│
│                          │ │ 📄 SR 2023.pdf               ││
│                          │ │ 이전 버전으로 추정 (VERSION_OF)││
│                          │ └──────────────────────────────┘│
│                          │                                  │
│                          │ ┌──────────────────────────────┐│
│                          │ │ 📄 환경경영 정책 v2.docx     ││
│                          │ │ 동일 주제: 기후변화 대응     ││
│                          │ └──────────────────────────────┘│
│                          │                                  │
│                          │ ┌──────────────────────────────┐│
│                          │ │ 📄 KCGS 2024 평가기준서.pdf  ││
│                          │ │ 매핑되는 평가기준 존재       ││
│                          │ └──────────────────────────────┘│
│                          │                                  │
│                          │ ──────────────                   │
│                          │                                  │
│                          │ [취소]         [라이브러리에 저장]│
└──────────────────────────┴──────────────────────────────────┘
```

**핵심 인터랙션**

- 개념 뱃지 옆 "수정" 아이콘 → 개념명 inline 편집
- 개념 뱃지 옆 "삭제" 아이콘 → 해당 개념 제거
- "관련 기존 문서" 카드 클릭 → 새 탭으로 Screen C 열림
- "라이브러리에 저장" → Screen A로 돌아가며 새 문서가 맨 앞에 추가된 것처럼 보임 (페이크)
- "취소" → Screen A로 돌아가기

**이 화면의 디자인 원칙**

- 3개 섹션 ("AI가 이해한 내용" / "자동 감지된 개념" / "관련 기존 문서") 사이에 명확한 구분선과 여백
- 개념 카드의 relevance 바는 단순한 컬러 프로그레스바 (Tailwind로 1분 구현)
- 관련 문서 카드의 "이전 버전으로 추정" 같은 설명 텍스트가 **온톨로지의 관계**를 자연어로 드러냄 → 여기서 개발자가 `document_relations` 테이블 필요성을 자동 이해

**이 화면이 실패하면 프로토타입 전체가 실패한다.** Day 4-5에 가장 많은 시간을 배정한다.

### 7.3 Screen C — Document Detail (Magic Moment #2)

**URL:** `/documents/:id`

**레이아웃 구조**

```
┌─────────────────────────────────────────────────────────────┐
│ < 라이브러리 > 환경 > 기후변화 대응                          │
├──────────────┬───────────────────────────┬─────────────────┤
│              │                           │                 │
│ 📄 메타패널  │ [AI 카탈로그] [원문]      │ 🔗 온톨로지 패널 │
│              │                           │                 │
│ SR 2024 v3   │ 📋 요약                   │ 관련 개념        │
│              │ ────────                  │ ─────           │
│ 업로드: 김대리│ 2024년 한화시스템의...    │ 기후변화 대응    │
│ 2026-04-05   │                           │ ████████ 95%    │
│              │ 🔑 핵심 키워드            │                 │
│ 카테고리:    │ [지속가능경영][ESG 전략]  │ 온실가스 배출    │
│ 환경         │ [기후변화 대응][공급망]   │ ███████  88%    │
│              │                           │                 │
│ 태그:        │ ❓ 답할 수 있는 질문      │ 이사회 거버넌스  │
│ SR2024 ×     │ · 온실가스 감축 목표는?   │ ██████   82%    │
│ 초안 ×       │ · 중대성 평가 주제는?     │                 │
│ [+ 추가]     │                           │ ─────           │
│              │ 📑 섹션 구조              │                 │
│ 상태: Active │ 1. CEO 인사말             │ 매핑된 표준      │
│              │ 2. 회사 개요              │ ─────           │
│ 버전 이력:   │ 3. 지속가능경영 전략      │ GRI              │
│ v3 (현재)    │ 4. ESG 거버넌스           │ · 305 (배출)    │
│ v2 (아카이브)│ 5. 환경                   │ · 2-9 (지배구조) │
│ v1 (아카이브)│ 6. 사회                   │                 │
│              │ 7. 지배구조               │ ESRS             │
│ 만료일:      │                           │ · E1 (기후)     │
│ 2027-04-05   │                           │                 │
│              │                           │ TCFD             │
│ [삭제]       │                           │ · Metrics       │
│              │                           │                 │
│              │                           │ ─────           │
│              │                           │                 │
│              │                           │ 연관 문서        │
│              │                           │ ─────           │
│              │                           │                 │
│              │                           │ 📄 SR 2023.pdf   │
│              │                           │ 이전 버전        │
│              │                           │                 │
│              │                           │ 📄 환경정책 v2  │
│              │                           │ 동일 주제        │
│              │                           │                 │
│              │                           │ 📄 KCGS 평가기준 │
│              │                           │ 매핑된 표준     │
│              │                           │                 │
└──────────────┴───────────────────────────┴─────────────────┘
```

**상세 스펙**

- **Breadcrumb 네비게이션**: 라이브러리 > 카테고리 > 하위 카테고리
- **왼쪽 메타 패널 (250px)**: 문서 기본 정보, 카테고리, 태그 편집 가능, 버전 이력 리스트
- **가운데 메인 (flexible)**: 탭 2개 ("AI 카탈로그" / "원문")
  - AI 카탈로그 탭: 요약, 키워드, 답할 수 있는 질문, 섹션 구조(mock 목차)
  - 원문 탭: 간단히 "원문 뷰어 영역 (프로토타입에서는 생략)" 안내 박스
- **오른쪽 온톨로지 패널 (320px)**: 3개 섹션
  - 관련 개념: 개념명 + relevance 바 + 클릭 가능
  - 매핑된 표준: 표준별 뱃지 그룹 (GRI / ESRS / TCFD 등)
  - 연관 문서: 관계 라벨 달린 문서 카드, 클릭 시 해당 문서 Detail로 이동

**핵심 인터랙션**

- 오른쪽 패널의 개념 클릭 → 해당 개념을 다루는 다른 문서 목록 팝오버
- 오른쪽 패널의 연관 문서 클릭 → 그 문서의 Detail 화면으로 이동 (네비게이션 연쇄)
- 태그 "+ 추가" → inline 추가 UI
- 버전 이력의 이전 버전 클릭 → "이 버전 보기" 팝오버 (mock)
- "삭제" 버튼 → 확인 다이얼로그 후 라이브러리로 이동

**이 화면의 메시지**

"파일이 사일로가 아니다. 지식망의 노드다." 오른쪽 온톨로지 패널이 이 메시지의 전부다. 패널 없이 그냥 메타 정보만 있으면 Google Drive와 다를 바 없다.

---

## 8. 디자인 시스템

### 8.1 컬러 팔레트

| 용도 | 색상 | Tailwind 클래스 |
|---|---|---|
| Primary | 딥 블루 그레이 | `bg-slate-900`, `text-slate-900` |
| Accent | 브랜드 블루 | `bg-blue-600`, `text-blue-600` |
| Background | 화이트 | `bg-white` |
| Surface | 라이트 그레이 | `bg-slate-50` |
| Border | 라이트 그레이 | `border-slate-200` |
| Text Primary | 딥 그레이 | `text-slate-900` |
| Text Secondary | 미디엄 그레이 | `text-slate-600` |
| Text Muted | 라이트 그레이 | `text-slate-400` |
| Success | 초록 | `bg-emerald-50`, `text-emerald-700` |
| Warning | 앰버 | `bg-amber-50`, `text-amber-700` |
| Danger | 레드 | `bg-red-50`, `text-red-700` |

### 8.2 타이포그래피

| 용도 | 크기 | 굵기 | Tailwind |
|---|---|---|---|
| 페이지 제목 | 24px | 600 | `text-2xl font-semibold` |
| 섹션 제목 | 18px | 600 | `text-lg font-semibold` |
| 카드 제목 | 16px | 500 | `text-base font-medium` |
| 본문 | 14px | 400 | `text-sm` |
| 캡션 | 12px | 400 | `text-xs text-slate-500` |

### 8.3 간격 원칙

- 카드 내부 padding: `p-4` (16px)
- 섹션 간 margin: `mb-6` (24px)
- 카드 간 gap: `gap-4` (16px)
- 아이콘과 텍스트: `gap-2` (8px)

### 8.4 뱃지 스타일

- 태그 뱃지: `bg-slate-100 text-slate-700 text-xs px-2 py-0.5 rounded-md`
- 상태 Active: `bg-emerald-50 text-emerald-700`
- 상태 Archived: `bg-slate-100 text-slate-600`
- 상태 Expired: `bg-amber-50 text-amber-700`
- 표준 뱃지: `bg-blue-50 text-blue-700 font-medium`

---

## 9. 개발 일정 (7일 집중 스프린트)

ASAP 모드 기준, Claude Code와 함께 7일 안에 완료 목표. 하루 6~8시간 집중 투입 가정.

### Day 1 — 기반 구축

**오전 (3~4h)**
- [ ] Node.js 설치 확인
- [ ] Vite 프로젝트 초기화
- [ ] Tailwind CSS 설정
- [ ] shadcn/ui 기본 컴포넌트 설치 (button, card, badge, input)
- [ ] 라우터 설정 (3개 페이지 빈 껍데기)
- [ ] `npm run dev` 실행 확인

**오후 (3~4h)**
- [ ] `src/data/mock.json` 초안 작성 (문서 5개 + 개념 4개 + 카테고리 전체)
- [ ] 공통 Layout 컴포넌트 (Header + Sidebar 틀)
- [ ] 디자인 토큰 tailwind.config.js에 반영
- [ ] Git 초기화 + 첫 커밋

**산출물**: 빈 화면 3개 + 네비게이션 작동 + mock 데이터 뼈대

### Day 2 — Screen A (Library) 1차

**오전 (3~4h)**
- [ ] 카테고리 트리 Sidebar 구현 (재귀 렌더링)
- [ ] 상단 Header (로고 + 검색바 + 아바타)
- [ ] mock.json에서 카테고리 → Sidebar 렌더

**오후 (3~4h)**
- [ ] 문서 카드 컴포넌트 (DocumentCard.jsx)
- [ ] 문서 카드 그리드 (4열 반응형)
- [ ] 상단 툴바 (업로드 버튼 + 필터 칩 + 정렬)
- [ ] mock.json 문서 목록 렌더

**산출물**: Screen A 시각적 완성, 카드 클릭 시 Screen C로 이동 (아직 Detail은 빈 상태)

### Day 3 — Screen A 마무리 + Mock 확장

**오전 (3~4h)**
- [ ] 카테고리 클릭 시 필터링 로직
- [ ] 필터 칩 토글 기능
- [ ] 검색바 작동 (제목/키워드 매칭)
- [ ] 카드에 온톨로지 힌트 뱃지 ("🔗 GRI·ESRS 매핑됨") 추가

**오후 (3~4h)**
- [ ] mock.json 확장: 문서 5개 → 15개, 개념 4개 → 30개
- [ ] 실제 ESG 문서명 리서치 (TCFD, 공급망 실사, 인권영향평가 등)
- [ ] 카드 호버 효과, 클릭 피드백

**산출물**: Screen A 완성본. 이 단계에서 스크린샷 1장 뽑아놓기

### Day 4 — Screen B (Upload) Phase 1~2

**오전 (3~4h)**
- [ ] 드래그앤드롭 존 UI (react-dropzone 사용 또는 native HTML5)
- [ ] 파일 선택 버튼
- [ ] 선택된 파일 → 분석 중 화면 전환
- [ ] 분석 중 스피너 + 단계별 텍스트 애니메이션 (2.5초)

**오후 (3~4h)**
- [ ] Phase 3 분석 결과 패널 레이아웃 (2단 구조)
- [ ] 왼쪽 파일 썸네일 + 기본 메타
- [ ] 카테고리/태그 편집 영역

**산출물**: Upload 화면 첫 두 Phase 완성

### Day 5 — Screen B (Upload) Phase 3 — Magic Moment

**오전 (4h)**
- [ ] "AI가 이해한 내용" 섹션 (요약 + 키워드 + 답할 수 있는 질문)
- [ ] "자동 감지된 개념" 섹션
  - 개념 카드 컴포넌트 (이름 + relevance 바 + 매핑된 표준)
  - relevance 프로그레스바 스타일
  - 편집/삭제 아이콘 (실제 작동까지는 불필요, UI만)

**오후 (4h)**
- [ ] "관련 기존 문서" 섹션
  - 관계 라벨 뱃지 (VERSION_OF, REFERENCES 등)
  - 관련 문서 카드
- [ ] 하단 "취소" / "라이브러리에 저장" 버튼
- [ ] 저장 버튼 클릭 시 Screen A로 이동 + localStorage에 새 문서 추가 (페이크)

**산출물**: Upload의 Magic Moment 완성. 여기서 개발 자신감이 확 붙는다

### Day 6 — Screen C (Detail)

**오전 (3~4h)**
- [ ] 3단 레이아웃 (왼쪽 메타 / 가운데 메인 / 오른쪽 온톨로지)
- [ ] 왼쪽 메타 패널 (기본 정보, 태그, 버전 이력, 상태, 만료일)
- [ ] Breadcrumb 네비게이션
- [ ] 가운데 탭 UI (AI 카탈로그 / 원문)
- [ ] AI 카탈로그 탭 내용 렌더

**오후 (3~4h)**
- [ ] 오른쪽 온톨로지 패널 (3개 섹션)
  - 관련 개념 (relevance 바)
  - 매핑된 표준 (뱃지 그룹)
  - 연관 문서 (관계 라벨 카드)
- [ ] 연관 문서 클릭 시 다른 Detail 화면으로 네비게이션
- [ ] 개념 클릭 시 팝오버 (이 개념을 다루는 다른 문서 목록)

**산출물**: 3개 화면 모두 완성. 전체 플로우 한 번 훑어보기

### Day 7 — 다듬기 + 배포 + 데모 준비

**오전 (3~4h)**
- [ ] 전반적인 여백, 정렬, 폰트 일관성 점검
- [ ] fade-in, slide-in 애니메이션 추가 (tailwind transition)
- [ ] 반응형 확인 (1920, 1440, 1280)
- [ ] 브라우저별 테스트 (Chrome, Safari)
- [ ] README.md 작성

**오후 (3~4h)**
- [ ] GitHub 레포 생성, push
- [ ] Vercel 연동 배포
- [ ] 공개 URL 확인
- [ ] 김대리 시나리오 데모 영상 녹화 (3분)
- [ ] 핵심 스크린샷 4장 정리 (Library, Upload 결과, Detail 온톨로지 패널, 전환 애니메이션)

**산출물**:
- 공개 URL
- GitHub 레포 링크
- 데모 영상 1개
- 스크린샷 4장
- README

### 일정 압축 시나리오 (5일 버전)

너무 타이트하면 다음과 같이 줄일 수 있다.

- Day 1-2: 기반 + Screen A (Day 1, 2 합침)
- Day 3-4: Screen B (Magic Moment는 여전히 하루 풀타임)
- Day 5: Screen C + 배포 + 데모

단, Magic Moment 품질이 떨어지면 전체 프로토타입 설득력이 급락하므로, Upload 화면에는 절대 시간을 줄이지 않는다.

---

## 10. 데모 시나리오 — 김대리의 하루

### 10.1 페르소나

**김대리** — 한화시스템 ESG팀, 입사 3년차. 주 업무는 지속가능경영보고서(SR) 작성 지원, KCGS 평가 대응. 엑셀과 한글 문서가 책상에 쌓여 있고, 매년 SR 발간 시즌마다 야근이다. 올해는 ESG팀이 AI 도구를 도입한다는 소문을 들었다.

### 10.2 데모 스크립트 (3분)

**[0:00-0:20] 오프닝 — Library 첫 진입**

내레이션: "아침 9시, 김대리가 ESG Knowledge Platform을 엽니다."

화면: Screen A (Library) 진입. 팀 전체가 공유하는 문서들이 카드로 쭉 펼쳐져 있다. 왼쪽엔 카테고리 트리, 상단엔 검색바.

포인트: "개인 Claude 프로젝트가 아니라 **팀 단위 지식 저장소**입니다. 김대리가 어제 박과장이 올린 KCGS 평가기준서도 여기서 바로 볼 수 있습니다."

**[0:20-0:45] 카테고리 탐색**

내레이션: "오늘 김대리는 SR 2024 초안 v4를 업로드해야 합니다. 먼저 기존 문서들이 어떻게 정리되어 있는지 봅니다."

화면: 왼쪽 사이드바에서 "환경" → "기후변화 대응" 클릭. 카드 그리드가 해당 카테고리 문서로 필터링됨. 카드 위에 "🔗 GRI·ESRS 매핑됨" 작은 뱃지가 보임.

포인트: "각 문서 카드에 **이미 AI가 분석한 표준 매핑 정보**가 뱃지로 보입니다. Claude 프로젝트엔 없는 온톨로지 기반 시각화입니다."

**[0:45-2:00] Upload Flow — Magic Moment**

내레이션: "자, 이제 SR 2024 초안 v4를 올립니다."

화면: 상단 "+ 업로드" 버튼 클릭 → Upload 페이지 → 파일 드래그 → 분석 중 애니메이션 (2.5초) → 분석 결과 패널 슬라이드 인.

포인트 (여기가 데모의 절정): "올린 지 3초 만에 AI가 이 문서를 완전히 이해했습니다. 요약, 키워드, 답할 수 있는 질문까지. 그리고 여기가 우리 제품의 진짜 차이입니다."

화면: 스크롤을 내려 "자동 감지된 개념" 섹션 보여줌. "기후변화 대응 95%, 온실가스 배출 88%, 이사회 거버넌스 82%". 각 개념 옆에 "GRI 305, ESRS E1 매핑"이라고 적혀 있음.

포인트: "AI가 **개념 3개를 자동 추출**했고, 각 개념이 **GRI·ESRS·TCFD 표준의 어느 조항에 매핑되는지** 자동으로 연결했습니다. 김대리가 평가 대응할 때 GRI 305 관련 문서가 필요하면 바로 찾을 수 있습니다."

화면: 더 스크롤 내려서 "관련 기존 문서" 섹션. "SR 2023.pdf — 이전 버전으로 추정", "환경경영 정책 v2 — 동일 주제", "KCGS 평가기준서 — 매핑된 표준".

포인트: "그리고 AI가 **기존 라이브러리 문서들과의 관계**까지 자동으로 판단했습니다. 이 새 문서가 SR 2023의 후속이라는 것, 환경정책과 같은 주제를 다룬다는 것, KCGS 평가기준과 매핑된다는 것을요. **Claude 프로젝트는 파일 하나씩만 보지만, 우리는 파일 간 관계까지 봅니다.**"

화면: "라이브러리에 저장" 클릭 → Screen A로 복귀, 새 문서가 맨 앞에 추가된 것처럼 보임.

**[2:00-2:45] Document Detail — 지식망의 일부**

내레이션: "며칠 뒤, 김대리가 이 문서를 다시 봅니다."

화면: 방금 올린 SR 2024 초안 v4 카드 클릭 → Screen C (Detail) 진입.

포인트: "왼쪽은 기본 메타, 가운데는 AI 카탈로그와 원문, **오른쪽이 핵심입니다.** 온톨로지 패널."

화면: 오른쪽 패널 강조. 관련 개념 3개 (relevance 바), 매핑된 표준 (GRI 305, ESRS E1, TCFD, KCGS G-19 뱃지), 연관 문서 3개.

포인트: "이 문서는 사일로에 갇혀 있지 않습니다. **지식망의 일부**로 살아있습니다. '이사회 거버넌스' 개념을 클릭하면..."

화면: '이사회 거버넌스' 개념 클릭 → 팝오버: "이 개념을 다루는 다른 문서 2개: 이사회 운영규정 2024, SR 2023".

포인트: "이 개념을 다루는 다른 문서 2개로 바로 연결됩니다. 김대리가 KCGS G-19 평가 대응할 때, 필요한 근거 자료를 **3초 만에** 찾을 수 있습니다."

**[2:45-3:00] 클로징**

내레이션: "이것이 Claude 프로젝트 팀 버전 + 온톨로지 강화입니다. 파일이 아닌 지식을 관리합니다."

화면: Library로 돌아가며 마무리.

### 10.3 데모 전 체크

- [ ] Vercel URL 접속 정상
- [ ] mock 데이터 로딩 정상 (새로고침 후에도)
- [ ] 드래그앤드롭 작동 (파일 아무거나)
- [ ] 3단계 화면 전환 매끄러움
- [ ] Detail 페이지 네비게이션 매끄러움
- [ ] 모바일/작은 화면에서 깨지지 않음 (1280 이상 보장)

---

## 11. 배포

### 11.1 Vercel 배포 절차

```bash
# 1. GitHub 레포 생성 (private 또는 public)
# 웹에서 github.com 접속 → New repository → esg-knowledge-prototype

# 2. 로컬에서 푸시
git remote add origin https://github.com/[username]/esg-knowledge-prototype.git
git branch -M main
git push -u origin main

# 3. Vercel 가입 (GitHub 계정 연동)
# https://vercel.com → Sign up with GitHub

# 4. Vercel 대시보드에서 Import Project
# → GitHub 레포 선택 → Deploy
# → 3분 후 URL 발급
```

### 11.2 발급 URL 예시

`https://esg-knowledge-prototype.vercel.app`

이 URL을 NC AI 챌린지 제안서 "PoC 실현 가능성" 섹션에 링크로 첨부하고, 한화시스템 정선원 팀장에게 공유한다.

### 11.3 후속 업데이트

GitHub main 브랜치에 푸시할 때마다 Vercel이 자동 재배포한다. 피드백 받고 수정하고 푸시만 하면 URL은 동일하게 유지된다.

---

## 12. 결과물 및 공유

### 12.1 최종 산출물 체크리스트

- [ ] 공개 URL (Vercel)
- [ ] GitHub 레포 (코드 + README)
- [ ] 데모 영상 3분 (mp4)
- [ ] 핵심 스크린샷 4장 (Library, Upload 결과 패널, Detail 온톨로지 패널, 개념 팝오버)
- [ ] 본 개발 계획 md 파일 (이 문서)
- [ ] mock.json (개발팀 참고용)

### 12.2 용도별 활용

| 용도 | 활용 방법 |
|---|---|
| NC AI 챌린지 제안서 | URL 링크 + 스크린샷 2장 삽입, "PoC 실현 가능성" 근거 |
| 한화시스템 정선원 팀장 미팅 | 노트북 열고 라이브 데모 → 피드백 받기 |
| 개발팀 킥오프 | URL 공유 후 코드 리뷰 + 이 문서로 요구사항 전달 |
| 투자자 피칭 | 데모 영상 재생 |
| 다른 고객사 영업 | 공개 URL 링크 전달 |

### 12.3 피드백 수집 계획

프로토타입 공개 후 1주일 안에 다음 3명에게 피드백을 받는다.

1. **정선원 팀장 (한화시스템)** — 실제 사용자 관점. "이거 우리 팀에서 쓸 수 있을까요?"
2. **박준기 (한국ESG데이터)** — 기술 관점. "백엔드 스펙이 명확히 읽히나요?"
3. **김보성 (EY한영)** — 컨설턴트 관점. "다른 고객사 제안에 쓸 수 있을까요?"

각자 30분 미팅으로 피드백 수집 후 v1.1 반영.

---

## 부록 A: Claude Code 활용 팁

### A.1 효과적인 프롬프트 패턴

Claude Code에게 작업을 시킬 때 다음 순서로 프롬프트를 구성한다.

1. **컨텍스트**: "이 프로젝트는 ESG 지식 관리 플랫폼 프로토타입이야. 기술 스택은 React + Vite + Tailwind + shadcn/ui."
2. **참조 문서**: "아래 개발 계획을 따라줘: [이 문서 첨부]"
3. **구체적 작업**: "지금 Screen A (Library)의 DocumentCard 컴포넌트를 만들어줘. mock.json의 documents 배열 타입을 받아서 렌더하고, 클릭 시 /documents/:id로 이동해야 해."
4. **수용 기준**: "카드에는 (1) 파일 타입 아이콘 (2) 제목 2줄 말줄임 (3) AI 요약 3줄 말줄임 (4) 태그 뱃지 최대 3개 (5) 온톨로지 힌트 뱃지가 있어야 해."

### A.2 단계별 커밋

Claude Code와 작업 중 각 화면 완성 시마다 Git commit을 찍는다. 그래야 뭔가 망가졌을 때 롤백 가능하다.

```bash
git add .
git commit -m "Screen A: Library 기본 레이아웃 완성"
git commit -m "Screen A: 카테고리 필터 추가"
git commit -m "Screen B: 드래그앤드롭 존 구현"
git commit -m "Screen B: 분석 결과 패널 완성"
# ...
```

### A.3 에러 디버깅

에러가 나면 스크린샷 + 에러 메시지 전체를 Claude Code에 붙여넣고 "이 에러 어떻게 고쳐?"라고 물어본다. 99%는 바로 해결된다.

### A.4 디자인 피드백

"이 화면 지금 좀 밋밋한데 어떻게 개선할까?" 같은 질문도 Claude Code가 잘 답한다. 단, 막연한 질문보다 "여백이 좁아 보여" 또는 "카드 간 구분이 약해" 같은 구체적 관찰을 제공하면 더 정확히 답한다.

---

## 부록 B: 최종 체크리스트

### B.1 기능 체크리스트

- [ ] Screen A: 카테고리 트리 작동
- [ ] Screen A: 문서 카드 그리드 렌더
- [ ] Screen A: 필터 칩 작동
- [ ] Screen A: 검색바 작동
- [ ] Screen A: 카드 클릭 → Detail 이동
- [ ] Screen A: 업로드 버튼 → Upload 이동
- [ ] Screen B: 드래그앤드롭 존
- [ ] Screen B: 파일 선택 버튼
- [ ] Screen B: 분석 중 애니메이션
- [ ] Screen B: 분석 결과 패널 3개 섹션
- [ ] Screen B: 저장 → Library 복귀
- [ ] Screen C: Breadcrumb
- [ ] Screen C: 메타 패널
- [ ] Screen C: 카탈로그/원문 탭
- [ ] Screen C: 온톨로지 패널 3개 섹션
- [ ] Screen C: 연관 문서 → 다른 Detail 네비게이션

### B.2 품질 체크리스트

- [ ] 모든 화면이 1280px 이상에서 깨지지 않음
- [ ] 폰트 일관성 (Pretendard 또는 Noto Sans KR)
- [ ] 컬러 일관성 (Tailwind 토큰만 사용)
- [ ] 카드 호버 효과 부드러움
- [ ] 페이지 전환 시 깜빡임 없음
- [ ] 이미지/아이콘 깨짐 없음
- [ ] 콘솔 에러 없음

### B.3 배포 체크리스트

- [ ] GitHub 레포 생성 및 푸시
- [ ] Vercel 연동 및 배포
- [ ] 공개 URL 접속 확인
- [ ] mock.json 정상 로딩
- [ ] 모바일 사파리 테스트
- [ ] README.md 작성 (프로젝트 설명, 로컬 실행법)

### B.4 데모 준비 체크리스트

- [ ] 데모 영상 녹화 (3분)
- [ ] 핵심 스크린샷 4장
- [ ] 데모 스크립트 숙지
- [ ] 피드백 수집 대상 3명 확정
- [ ] NC AI 제안서에 URL 삽입 준비

---

## 마치며

이 프로토타입은 제품의 **본질을 시각으로 증명**하는 도구다. 코드의 완성도보다 "처음 본 사람이 3분 안에 컨셉을 이해하느냐"가 유일한 평가 기준이다. 시각적 디테일과 Magic Moment에 시간을 쓰고, 기술적 복잡도는 과감히 버려라.

7일 후 Vercel URL이 나오면, 그 하나의 링크가 지금까지 작성한 모든 PRD와 기술 노트보다 더 강력한 설득 자료가 된다. 직접 만드는 것의 힘이 거기에 있다.

**시작은 `npm create vite@latest esg-knowledge-prototype -- --template react` 이 한 줄이다.**

---

*문서 끝. v1.0 — 2026년 4월*
