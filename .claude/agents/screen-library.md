# Agent: Screen A — Document Library 구현

Library 화면은 사용자가 처음 보는 화면이다. 팀 단위 지식 저장소 느낌을 주어야 한다. "개인 Claude 프로젝트가 아닌 팀 공유 라이브러리"라는 인상이 핵심.

---

## URL

`/` 또는 `/library`

---

## 레이아웃 구조

```
┌─────────────────────────────────────────────────────────┐
│ Header: 로고 "ESG Knowledge" | 검색바 | 김대리 아바타    │
├──────────┬──────────────────────────────────────────────┤
│          │ 상단 툴바: [+ 업로드] [필터 칩들] [정렬]      │
│ 카테고리 ├──────────────────────────────────────────────┤
│ 트리     │ 문서 카드 그리드 (4열 반응형)                 │
│ (240px)  │                                              │
└──────────┴──────────────────────────────────────────────┘
```

---

## 생성할 파일

| 파일 | 역할 |
|---|---|
| `src/components/layout/Header.jsx` | 공통 헤더 |
| `src/components/layout/Sidebar.jsx` | 카테고리 트리 사이드바 |
| `src/components/layout/Layout.jsx` | Header + Sidebar + children 감싸기 |
| `src/components/library/DocumentCard.jsx` | 문서 카드 |
| `src/components/library/Toolbar.jsx` | 상단 툴바 (업로드 버튼, 필터, 정렬) |
| `src/components/library/FilterChip.jsx` | 필터 칩 단일 컴포넌트 |
| `src/pages/LibraryPage.jsx` | 페이지 조합 |

---

## 컴포넌트 상세

### Header (`src/components/layout/Header.jsx`)

- 왼쪽: 로고 텍스트 "ESG Knowledge" (`text-lg font-semibold text-slate-900`)
- 가운데: 검색 Input (placeholder: "문서, 개념, 태그로 검색...", `lucide-react`의 `Search` 아이콘)
- 오른쪽: 김대리 아바타 (이니셜 "김" 원형 뱃지, `bg-blue-600 text-white rounded-full w-8 h-8`)
- 전체: `bg-white border-b border-slate-200 px-6 py-3 flex items-center`

### Sidebar 카테고리 트리 (`src/components/layout/Sidebar.jsx`)

- `mock.json`의 `categories` 배열을 재귀적으로 렌더링
- 각 카테고리는 펼치기/접기 가능 (`ChevronRight` / `ChevronDown` 아이콘)
- 카테고리명 옆에 해당 카테고리 하위 문서 개수 뱃지
- 선택된 카테고리는 `bg-slate-100 text-blue-600` 강조
- 전체 선택 해제 옵션: "전체 문서"
- 너비: `w-60` (240px), `bg-slate-50 border-r border-slate-200`

### DocumentCard (`src/components/library/DocumentCard.jsx`)

mock.json의 `documents` 배열 아이템 하나를 받아 렌더링.

**사용하는 mock 필드**: `id`, `title`, `type`, `status`, `summary`, `tags`, `version`, `uploaded_at`, `concepts`, `standards`, `related_documents`

구성:
1. **상단**: 파일 타입 아이콘 (PDF=red, DOCX=blue, XLSX=green) + 상태 뱃지 (Active/Archived/Expired)
2. **본문**: 제목 (2줄 말줄임 `line-clamp-2`) + AI 요약 (3줄 말줄임 `line-clamp-3 text-slate-600 text-sm`)
3. **온톨로지 힌트 뱃지**: 연관 문서 수와 매핑된 표준 표시 (예: "3 연관 문서", "GRI·ESRS 매핑됨")
   - 이 뱃지가 Claude 프로젝트와의 차이를 드러내는 장치
4. **하단**: 태그 뱃지 (최대 3개) + 버전 "v3" + 업로드일

스타일:
- `bg-white border border-slate-200 rounded-lg p-4`
- 호버: `hover:shadow-md hover:border-slate-300 transition-all cursor-pointer`
- 클릭 시: `useNavigate()`로 `/documents/${doc.id}`로 이동

### Toolbar (`src/components/library/Toolbar.jsx`)

- 왼쪽: `+ 업로드` 버튼 (`bg-blue-600 text-white`, 클릭 → `/upload`로 navigate)
- 가운데: 필터 칩들 ("내 업로드", "이번 주", "KCGS 관련", "초안")
  - 토글 방식: 선택 시 `bg-blue-100 text-blue-700`, 미선택 시 `bg-slate-100 text-slate-600`
- 오른쪽: 정렬 드롭다운 (최신순/이름순/크기순)

### LibraryPage (`src/pages/LibraryPage.jsx`)

- Layout 컴포넌트로 감싸기
- useState로 관리: `selectedCategory`, `activeFilters[]`, `sortBy`, `searchQuery`
- 필터링 로직 (클라이언트 사이드):
  - 카테고리 선택 시 `category_id` 매칭 (하위 카테고리 포함)
  - "내 업로드" → `uploaded_by === "김대리"`
  - "이번 주" → `uploaded_at`이 최근 7일 이내
  - "KCGS 관련" → `standards` 배열에 KCGS 포함
  - "초안" → `tags`에 "초안" 포함
  - 검색 → `title` 또는 `keywords` 배열에서 매칭
- 그리드: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4`

---

## 네비게이션

- `+ 업로드` 버튼 → `/upload`
- 카드 클릭 → `/documents/:id`
- 카테고리 클릭 → 클라이언트 사이드 필터 (URL 변경 없이 상태로 관리)

---

## 완료 확인

- [ ] Header에 로고, 검색바, 아바타 표시
- [ ] 사이드바에 카테고리 트리 렌더, 펼치기/접기 작동
- [ ] 카테고리 클릭 시 카드 그리드 필터링
- [ ] 문서 카드에 타입 아이콘, 상태 뱃지, 제목, 요약, 태그, 온톨로지 힌트 표시
- [ ] 필터 칩 토글 작동
- [ ] 검색바 입력 시 실시간 필터링
- [ ] 카드 호버 시 그림자 효과
- [ ] 카드 클릭 시 Detail 페이지로 이동
- [ ] 업로드 버튼 클릭 시 Upload 페이지로 이동
- [ ] 4열 반응형 그리드 (xl:4, lg:3, md:2, sm:1)
