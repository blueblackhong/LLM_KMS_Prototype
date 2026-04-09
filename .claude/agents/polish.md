# Agent: 디자인 다듬기 + 반응형 + 애니메이션

모든 화면 구현이 끝난 후 시각적 완성도를 높인다. "그림"이 아닌 "작동하는 앱"으로 보여야 한다.

---

## 체크리스트

### 1. 여백 및 정렬 일관성

- [ ] 모든 페이지의 좌우 padding 통일 (`px-6`)
- [ ] 섹션 간 margin 통일 (`mb-6`)
- [ ] 카드 내부 padding 통일 (`p-4`)
- [ ] 아이콘-텍스트 간격 통일 (`gap-2`)
- [ ] 헤더 높이 통일 (모든 페이지에서 동일)
- [ ] 사이드바 너비 통일 (Library와 Detail에서)

### 2. 폰트 일관성

- [ ] 페이지 제목: `text-2xl font-semibold`
- [ ] 섹션 제목: `text-lg font-semibold`
- [ ] 카드 제목: `text-base font-medium`
- [ ] 본문: `text-sm`
- [ ] 캡션/보조: `text-xs text-slate-500`
- [ ] 한글 폰트 적용 확인 (body에 font-family 설정)

### 3. 컬러 일관성

- [ ] 하드코딩된 색상 없음 (Tailwind 토큰만 사용)
- [ ] 파일 타입 아이콘 색상 통일: PDF=red-500, DOCX=blue-500, XLSX=emerald-500, PPTX=orange-500
- [ ] 뱃지 색상이 CLAUDE.md 디자인 시스템과 일치
- [ ] hover 상태 색상 통일

### 4. 애니메이션 추가

#### 페이지 전환
```jsx
// 각 페이지 최상위 div에 추가
<div className="animate-in fade-in duration-200">
```

또는 Tailwind transition으로:
```jsx
<div className="opacity-0 animate-[fadeIn_0.3s_ease-in_forwards]">
```

`index.css`에 keyframe 추가:
```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
```

#### 카드 호버
```
hover:shadow-md hover:-translate-y-0.5 transition-all duration-200
```

#### Upload 분석 단계
- 각 step fade-in: `transition-opacity duration-300`
- 스피너: `animate-spin`

#### 팝오버/드롭다운
- 열릴 때 scale 애니메이션 (Radix UI 기본 제공)

### 5. 반응형 확인

**지원 해상도** (1280px 이상 보장):

| 해상도 | 확인 사항 |
|---|---|
| 1920px | 4열 그리드, 여유 있는 간격 |
| 1440px | 4열 그리드, 적절한 간격 |
| 1280px | 3열 그리드, 최소 간격 유지 |

체크:
- [ ] Library: 카드 그리드 열 수 조정 (xl:4, lg:3, md:2)
- [ ] Detail: 3단 레이아웃 유지 (최소 1280px)
- [ ] Upload: 2단 레이아웃 유지
- [ ] Header: 검색바 너비 조정
- [ ] 사이드바: 고정 너비 유지

### 6. 인터랙션 피드백

- [ ] 모든 클릭 가능 요소에 `cursor-pointer`
- [ ] 버튼 hover 시 색상 변화
- [ ] 카드 hover 시 그림자 변화
- [ ] 활성 필터 칩 시각적 구분
- [ ] 카테고리 선택 시 배경색 변화

### 7. 에러 상태

- [ ] 콘솔에 Warning/Error 없음
- [ ] React key prop 경고 없음
- [ ] 존재하지 않는 문서 ID 접근 시 fallback 표시
- [ ] 이미지/아이콘 깨짐 없음

### 8. 시각적 디테일

- [ ] 스크롤바 스타일 (사이드바, 온톨로지 패널)
- [ ] 문서 카드 말줄임 처리 (제목 2줄, 요약 3줄)
- [ ] 태그 뱃지 overflow 처리 (최대 3개 + "+N" 표시)
- [ ] 빈 상태 처리 (필터 결과 없을 때 "일치하는 문서가 없습니다")

---

## 파일 타입 아이콘 컴포넌트

공통으로 사용되는 파일 아이콘을 통일:

```jsx
// src/components/ui/FileTypeIcon.jsx
import { FileText, FileSpreadsheet, Presentation, File } from "lucide-react";

const iconMap = {
  pdf: { icon: FileText, color: "text-red-500" },
  docx: { icon: FileText, color: "text-blue-500" },
  xlsx: { icon: FileSpreadsheet, color: "text-emerald-500" },
  pptx: { icon: Presentation, color: "text-orange-500" },
  txt: { icon: File, color: "text-slate-400" },
};
```

---

## 완료 확인

- [ ] 위 체크리스트 항목 전부 통과
- [ ] 3개 화면 순회 시 시각적 불일치 없음
- [ ] "작동하는 앱"으로 보임 (정선원 팀장 1차 반응 기준)
- [ ] 데모 시나리오 3분 내 완주 가능
