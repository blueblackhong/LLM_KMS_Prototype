# Agent: Screen C — Document Detail 구현 (Magic Moment #2)

이 화면의 메시지: **"파일이 사일로가 아니다. 지식망의 노드다."** 오른쪽 온톨로지 패널이 이 메시지의 전부다. 패널 없이 메타 정보만 있으면 Google Drive와 다를 바 없다.

---

## URL

`/documents/:id`

---

## 레이아웃 구조 (3단)

```
┌──────────────────────────────────────────────────────────┐
│ < 라이브러리 > 환경 > 기후변화 대응                       │
├──────────────┬──────────────────────┬────────────────────┤
│ 📄 메타 패널  │ [AI 카탈로그] [원문] │ 🔗 온톨로지 패널    │
│ (250px)      │ (flex, 나머지)       │ (320px)            │
└──────────────┴──────────────────────┴────────────────────┘
```

---

## 생성할 파일

| 파일 | 역할 |
|---|---|
| `src/components/detail/Breadcrumb.jsx` | 경로 네비게이션 |
| `src/components/detail/MetaPanel.jsx` | 왼쪽 메타 정보 패널 |
| `src/components/detail/CatalogTab.jsx` | AI 카탈로그 탭 내용 |
| `src/components/detail/OriginalTab.jsx` | 원문 탭 (플레이스홀더) |
| `src/components/detail/OntologyPanel.jsx` | 오른쪽 온톨로지 패널 |
| `src/components/detail/ConceptItem.jsx` | 개념 아이템 (relevance 바 + 클릭) |
| `src/components/detail/StandardBadgeGroup.jsx` | 표준 뱃지 그룹 |
| `src/components/detail/RelatedDocItem.jsx` | 연관 문서 아이템 |
| `src/pages/DetailPage.jsx` | 페이지 조합 |

---

## 데이터 흐름

1. `useParams()`로 `:id` 추출
2. `mock.json.documents`에서 `id` 매칭하여 문서 데이터 가져오기
3. `mock.json.categories`에서 `category_id` 매칭하여 카테고리 경로 구성
4. `mock.json.concepts`에서 문서의 `concepts[].id` 매칭하여 상세 개념 정보

---

## 컴포넌트 상세

### Breadcrumb

- "라이브러리" (클릭 → `/`) > 상위 카테고리 > 하위 카테고리
- 현재 카테고리는 굵게 표시
- `text-sm text-slate-500`, 구분자 `ChevronRight` 아이콘

### MetaPanel (왼쪽, w-64 / 250px)

mock 필드 사용: `title`, `type`, `uploaded_by`, `uploaded_at`, `updated_at`, `category_id`, `tags`, `status`, `version`, `size_kb`, `tokens`

구성:
- 파일 타입 아이콘 + 제목 (`text-base font-medium`)
- 구분선
- **업로드 정보**: 업로더명, 업로드일, 수정일
- **카테고리**: 카테고리명 표시
- **태그**: 뱃지 리스트 + `[+ 추가]` 링크 (UI만)
- **상태**: Active/Archived/Expired 뱃지
- **버전 이력**:
  - 현재 버전: `v{version} (현재)` 강조
  - 이전 버전들: 임의로 v2, v1 표시 (mock)
  - 이전 버전 클릭 → "이 버전 보기" 팝오버 (UI만)
- **만료일**: 업로드일 + 1년으로 계산하여 표시
- **[삭제]** 버튼: `text-red-500`, 클릭 → confirm 다이얼로그 → `/`로 이동

스타일: `bg-slate-50 border-r border-slate-200 p-6 overflow-y-auto`

### CatalogTab (가운데 메인 영역)

mock 필드 사용: `summary`, `keywords`, `answerable_questions`

4개 섹션:

1. **📋 요약**: `summary` 전문 표시 (`text-sm text-slate-700 leading-relaxed`)
2. **🔑 핵심 키워드**: `keywords` → 뱃지 그룹 (표준 뱃지 스타일 `bg-blue-50 text-blue-700`)
3. **❓ 답할 수 있는 질문**: `answerable_questions` → 불릿 리스트 (`text-sm text-slate-600`)
4. **📑 섹션 구조**: mock 목차 하드코딩 (이 문서 전용)
   ```
   1. CEO 인사말
   2. 회사 개요
   3. 지속가능경영 전략
   4. ESG 거버넌스
   5. 환경
   6. 사회
   7. 지배구조
   ```

### OriginalTab

플레이스홀더 박스:
- `bg-slate-50 border border-dashed border-slate-300 rounded-lg p-12 text-center`
- 텍스트: "원문 뷰어 영역 (프로토타입에서는 생략)"
- `text-slate-400`

### OntologyPanel (오른쪽, w-80 / 320px) — 핵심

3개 섹션으로 구성. 이 패널이 이 화면의 존재 이유.

#### 섹션 1: 관련 개념

mock 필드: 문서의 `concepts[]` → `mock.json.concepts`에서 상세 매칭

각 ConceptItem:
- 개념명 (`text-sm font-medium`, 클릭 가능)
- relevance 프로그레스바 (Upload의 ConceptCard와 동일 스타일)
- relevance 퍼센트
- **클릭 시 Popover**: "이 개념을 다루는 다른 문서" 목록
  - mock.json.documents에서 같은 `concept.id`를 가진 다른 문서들 필터
  - 각 문서명 클릭 → 해당 Detail 페이지로 이동

#### 섹션 2: 매핑된 표준

mock 필드: 문서의 `standards[]`

표준별 뱃지 그룹:
- 표준 이름 (GRI, ESRS, TCFD, KCGS 등) 헤더
- 조항 코드 뱃지 (`bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded`)
- 예: `GRI` 아래 `305`, `2-9` 뱃지

#### 섹션 3: 연관 문서

mock 필드: 문서의 `related_documents[]`

각 RelatedDocItem:
- 파일 타입 아이콘 + 문서 제목
- 관계 라벨 (`text-xs text-slate-500`)
  - `VERSION_OF` → "이전 버전"
  - `SUPERSEDED_BY` → "이 버전으로 대체됨"
  - `REFERENCES` → "기반 자료로 참조"
  - `SAME_TOPIC` → "동일 주제"
- 클릭 → 해당 문서의 Detail 페이지로 이동 (`/documents/:id`)
- **네비게이션 연쇄**: 연관 문서 클릭 → 새 Detail → 그 문서의 연관 문서... 이 흐름이 "지식망" 경험

스타일: `bg-slate-50 border-l border-slate-200 p-6 overflow-y-auto`

---

## Tabs 구현

shadcn/ui `Tabs` 컴포넌트 사용:
- `TabsList`: "AI 카탈로그" | "원문"
- 기본 선택: "AI 카탈로그"

---

## 문서를 찾지 못했을 때

`mock.json.documents`에서 `:id`에 매칭되는 문서가 없으면:
- "문서를 찾을 수 없습니다" 메시지 + 라이브러리로 돌아가기 링크

---

## 완료 확인

- [ ] Breadcrumb 표시, "라이브러리" 클릭 시 `/`로 이동
- [ ] 왼쪽 메타 패널: 기본 정보, 태그, 버전 이력, 상태 표시
- [ ] 가운데 AI 카탈로그 탭: 요약, 키워드, 질문, 섹션 구조 표시
- [ ] 가운데 원문 탭: 플레이스홀더 표시
- [ ] 오른쪽 온톨로지 패널 - 관련 개념: relevance 바 표시
- [ ] 개념 클릭 시 팝오버: 같은 개념을 다루는 다른 문서 목록
- [ ] 오른쪽 - 매핑된 표준: 표준별 뱃지 그룹 표시
- [ ] 오른쪽 - 연관 문서: 관계 라벨 카드, 클릭 시 다른 Detail로 이동
- [ ] 3단 레이아웃이 1280px 이상에서 깨지지 않음
- [ ] "삭제" 클릭 → confirm → Library로 이동
