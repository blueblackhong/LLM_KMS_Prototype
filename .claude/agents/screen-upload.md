# Agent: Screen B — Upload Flow 구현 (Magic Moment #1)

**이 화면이 실패하면 프로토타입 전체가 실패한다.** 품질을 최우선으로 한다.

Upload Flow는 3단계(Phase)로 구성된다. 파일 드롭 → 분석 애니메이션 → 분석 결과 패널. AI가 문서를 "이해"하고 온톨로지를 자동 추출하는 경험이 이 화면의 전부다.

---

## URL

`/upload`

---

## Phase 1: 드래그앤드롭 존

```
┌─────────────────────────────────────────────────────┐
│ < 라이브러리로 돌아가기                               │
├─────────────────────────────────────────────────────┤
│                                                      │
│        ┌────────────────────────────────┐            │
│        │        📁                      │            │
│        │   파일을 여기에 드롭하거나      │            │
│        │        [파일 선택]              │            │
│        │   PDF, DOCX, XLSX, TXT 지원    │            │
│        │   최대 50MB                    │            │
│        └────────────────────────────────┘            │
│                                                      │
└─────────────────────────────────────────────────────┘
```

### 구현 스펙

- HTML5 네이티브 드래그앤드롭 사용 (외부 라이브러리 불필요)
- 드롭 존: `border-2 border-dashed border-slate-300 rounded-xl p-16 text-center`
- 드래그 오버 시: `border-blue-400 bg-blue-50` 으로 전환
- 파일 선택 버튼: `<input type="file" hidden>` + 커스텀 Button 트리거
- 지원 포맷 표시: `text-xs text-slate-400`
- **실제 파일을 읽지 않는다.** 파일명만 받고, mock.json의 데이터를 "분석 결과"로 보여줌
- 상단 "< 라이브러리로 돌아가기" 링크: `useNavigate()`로 `/`로 이동

### 파일 → mock 매핑 로직

어떤 파일을 올려도 mock.json의 `doc-001` (SR 2024 초안) 데이터를 분석 결과로 사용한다. 단, 업로드된 파일명은 실제 파일명으로 표시.

---

## Phase 2: 분석 중 애니메이션 (2.5초)

파일이 드롭/선택되자마자 화면이 전환되며 다음 텍스트가 순차 표시:

| 순서 | 아이콘 | 텍스트 | 시점 |
|---|---|---|---|
| 1 | 📄 | 파일 읽는 중... | 0ms |
| 2 | 🔍 | 내용 분석 중... | 500ms |
| 3 | 🧠 | 개념 추출 중... | 1000ms |
| 4 | 🔗 | 기존 지식과 연결 중... | 1500ms |
| 5 | ✨ | 완료! | 2000ms |

### 구현 방식

```jsx
const steps = [
  { icon: "📄", text: "파일 읽는 중..." },
  { icon: "🔍", text: "내용 분석 중..." },
  { icon: "🧠", text: "개념 추출 중..." },
  { icon: "🔗", text: "기존 지식과 연결 중..." },
  { icon: "✨", text: "완료!" },
];
```

- `useState`로 현재 step 인덱스 관리
- `useEffect` + `setInterval` (500ms)로 순차 진행
- 각 step은 fade-in 애니메이션 (`opacity-0 → opacity-100 transition-opacity`)
- 스피너: `animate-spin` 원형 (lucide-react의 `Loader2`)
- 마지막 "완료!" 후 500ms 대기 → Phase 3으로 전환
- 배경: 화면 중앙에 집중, `flex items-center justify-center min-h-[60vh]`

---

## Phase 3: 분석 결과 패널 (Magic Moment)

2단 레이아웃. 왼쪽 파일 정보, 오른쪽 AI 분석 결과.

```
┌──────────────────────────┬──────────────────────────────┐
│                          │                              │
│ [파일 아이콘/이름]       │ 🧠 AI가 이해한 내용          │
│                          │ 요약 + 키워드 + 질문          │
│ 크기 / 페이지 / 토큰    │                              │
│                          │ 🔗 자동 감지된 개념           │
│ 카테고리: [드롭다운]     │ 개념 카드 (relevance 바)      │
│                          │                              │
│ 태그: [편집 가능]        │ 📎 관련 기존 문서             │
│                          │ 관계 라벨 달린 카드           │
│                          │                              │
│                          │ [취소]    [라이브러리에 저장]  │
└──────────────────────────┴──────────────────────────────┘
```

### 생성할 파일

| 파일 | 역할 |
|---|---|
| `src/components/upload/DropZone.jsx` | Phase 1 드래그앤드롭 |
| `src/components/upload/AnalyzingStep.jsx` | Phase 2 애니메이션 |
| `src/components/upload/AnalysisResult.jsx` | Phase 3 전체 레이아웃 |
| `src/components/upload/FileMetaPanel.jsx` | Phase 3 왼쪽 파일 정보 |
| `src/components/upload/AiInsightPanel.jsx` | Phase 3 오른쪽 AI 분석 |
| `src/components/upload/ConceptCard.jsx` | 개념 카드 (이름 + relevance 바) |
| `src/components/upload/RelatedDocCard.jsx` | 관련 문서 카드 |
| `src/pages/UploadPage.jsx` | 페이지 조합 + phase 상태 관리 |

### 왼쪽 패널 (FileMetaPanel) — mock 필드 사용

- 파일 타입 아이콘 (실제 업로드 파일 확장자 기반)
- 파일명: 실제 업로드된 파일명 표시
- 크기: `doc-001.size_kb` → "4.8 MB" 포맷
- 추정 토큰: `doc-001.tokens` → "48,500" 포맷
- 카테고리 드롭다운: `mock.json.categories`에서 선택
- 태그 편집: `doc-001.tags` 기본값, `+ 추가` 버튼

### 오른쪽 패널 (AiInsightPanel) — 3개 섹션

#### 섹션 1: AI가 이해한 내용

- **요약**: `doc-001.summary` 표시
- **키워드**: `doc-001.keywords` 배열 → 뱃지로 렌더
- **답할 수 있는 질문**: `doc-001.answerable_questions` → 불릿 리스트

#### 섹션 2: 자동 감지된 개념

`doc-001.concepts` 배열을 ConceptCard로 렌더.

ConceptCard 구성:
- 개념명 (`text-sm font-medium`)
- relevance 프로그레스바: `bg-blue-600` 너비를 `relevance * 100%`로
  - 90%+: `bg-blue-600`
  - 70-89%: `bg-blue-500`
  - 50-69%: `bg-blue-400`
- relevance 퍼센트 텍스트 (`text-xs text-slate-500`)
- 매핑된 표준: `mock.json.concepts`에서 `id` 매칭 → `standards_mapped` 배열 표시
- 편집/삭제 아이콘 (UI만, 실제 작동 불필요)
- `[+ 개념 수동 추가]` 링크 (UI만)

#### 섹션 3: 관련 기존 문서

`doc-001.related_documents` 배열을 RelatedDocCard로 렌더.

RelatedDocCard 구성:
- 파일 아이콘 + 제목 (mock.json.documents에서 id로 찾기)
- 관계 라벨: `relation` 값을 자연어로 변환
  - `VERSION_OF` → "이전 버전으로 추정"
  - `REFERENCES` → "기반 자료로 참조"
  - `SUPERSEDED_BY` → "이 버전으로 대체됨"
  - `SAME_TOPIC` → "동일 주제"
  - `MAPPED_STANDARD` → "매핑되는 평가기준 존재"
- 클릭 시: 새 탭으로 `/documents/:id` 열림

### 하단 버튼

- **취소**: `/`로 navigate
- **라이브러리에 저장**: 
  1. `localStorage`에 "새 문서 추가됨" 플래그 저장
  2. `/`로 navigate
  3. LibraryPage에서 플래그 확인 시 새 문서 카드가 맨 앞에 표시되는 효과 (선택적)

---

## 섹션 간 구분

3개 섹션 사이에 `<Separator />` (shadcn/ui) + `my-6` 여백으로 명확히 구분.

---

## 이 화면의 디자인 원칙

1. 개념 카드의 relevance 바가 "AI가 이해했다"는 느낌을 시각적으로 전달
2. 관련 문서 카드의 관계 라벨("이전 버전으로 추정")이 온톨로지 관계를 자연어로 드러냄
3. 이 화면에서 개발자가 `document_relations` 테이블 필요성을 자동 이해해야 함

---

## 완료 확인

- [ ] 드래그앤드롭 존 표시, 파일 드롭 시 Phase 2로 전환
- [ ] 파일 선택 버튼으로도 파일 선택 가능
- [ ] 분석 중 애니메이션 5단계 순차 표시 (2.5초)
- [ ] 분석 결과 패널 2단 레이아웃 표시
- [ ] AI 이해 내용 (요약, 키워드, 질문) 표시
- [ ] 자동 감지 개념 카드 3개 + relevance 바 표시
- [ ] 관련 기존 문서 카드 + 관계 라벨 표시
- [ ] "라이브러리에 저장" → Library로 이동
- [ ] "취소" → Library로 이동
- [ ] 전체 흐름이 매끄럽고 "작동하는 앱"처럼 보임
