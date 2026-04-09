# Agent: Mock 데이터 설계 및 확장

`src/data/mock.json` 단일 파일에 모든 프로토타입 데이터를 집중한다. ESG 실무자가 "우리 문서랑 똑같네" 할 수준의 현실성이 기준이다.

---

## 파일 위치

`src/data/mock.json` (유일한 데이터 소스, 다른 데이터 파일 생성 금지)

---

## 스키마 정의

```json
{
  "categories": [],
  "documents": [],
  "concepts": [],
  "current_user": {}
}
```

---

## categories 스키마

```json
{
  "id": "cat-env",
  "name": "환경 (E)",
  "children": [
    { "id": "cat-env-climate", "name": "기후변화 대응", "parent": "cat-env" },
    { "id": "cat-env-emission", "name": "온실가스 배출", "parent": "cat-env" },
    { "id": "cat-env-energy", "name": "에너지 관리", "parent": "cat-env" }
  ]
}
```

확정된 최상위 카테고리 4개:
1. **환경 (E)**: 기후변화 대응, 온실가스 배출, 에너지 관리, 폐기물 관리, 수자원 관리
2. **사회 (S)**: 인권 및 노동, 안전보건, 공급망 관리, 지역사회
3. **지배구조 (G)**: 이사회 운영, 윤리경영, 리스크 관리
4. **표준 및 평가 기준**: GRI, KCGS, TCFD, ESRS, ISO

---

## documents 스키마 (필수 필드)

```json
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
  "summary": "...",
  "keywords": ["지속가능경영", "ESG 전략"],
  "answerable_questions": [
    "2024년 온실가스 배출 감축 목표는 얼마인가?"
  ],
  "concepts": [
    { "id": "con-climate", "name": "기후변화 대응", "relevance": 0.95 }
  ],
  "standards": [
    { "name": "GRI", "code": "305" }
  ],
  "related_documents": [
    { "id": "doc-002", "relation": "REFERENCES", "label": "기반 자료로 참조" }
  ]
}
```

### 필드 규칙

- `id`: `doc-001` ~ `doc-015` 형식
- `type`: pdf, docx, xlsx, pptx, txt 중 하나
- `status`: Active, Archived, Expired 중 하나
- `uploaded_by`: "김대리", "박과장", "이사원", "최팀장" 중 하나
- `relation` 값: VERSION_OF, SUPERSEDED_BY, REFERENCES, SAME_TOPIC, MAPPED_STANDARD

---

## concepts 스키마 (필수 필드)

```json
{
  "id": "con-climate",
  "name": "기후변화 대응",
  "description": "기후변화 리스크와 기회에 대한 기업의 대응 전략 및 이행 활동",
  "aliases": ["기후 리스크 관리", "climate change response"],
  "standards_mapped": ["GRI 305", "ESRS E1", "TCFD", "KCGS E-19"],
  "document_count": 4
}
```

### 개념 id 형식: `con-xxx`

---

## 확장 목표

### 문서 15개

개발 계획에 명시된 초기 5개 + 추가 10개:

**초기 5개** (개발 계획에 이미 정의됨):
1. `doc-001`: 한화시스템 지속가능경영보고서 2024 초안 v3.docx
2. `doc-002`: KCGS 2024 ESG 평가기준서.pdf
3. `doc-003`: 한화시스템 지속가능경영보고서 2023.pdf
4. `doc-004`: 2024 환경경영 정책 v2.docx
5. `doc-005`: 이사회 운영규정 2024 개정본.docx

**추가 10개** (ESG 실무에서 실제로 다루는 문서명):
6. `doc-006`: TCFD 기후리스크 분석 보고서 2024.pdf
7. `doc-007`: 공급망 ESG 실사 가이드라인.pdf
8. `doc-008`: 인권영향평가 결과서 2024.docx
9. `doc-009`: 안전보건 중장기 로드맵 2024-2028.pptx
10. `doc-010`: GRI Standards 2021 한국어 요약본.pdf
11. `doc-011`: 온실가스 배출량 산정 데이터 2024.xlsx
12. `doc-012`: 윤리경영 실천 규범.docx
13. `doc-013`: CDP 기후변화 질의서 응답안 2024.docx
14. `doc-014`: ESG 리스크 매트릭스.xlsx
15. `doc-015`: ESRS 적용 가이드 (E1-E5).pdf

### 개념 30개

ESG 주요 개념들:

**환경 (E) 계열**: 기후변화 대응, 온실가스 배출, 에너지 효율, 재생에너지, 폐기물 관리, 수자원 관리, 생물다양성, 탄소중립, Scope 1/2/3, 순환경제

**사회 (S) 계열**: 인권경영, 노동 관행, 산업안전보건, 공급망 실사, 다양성과 포용, 지역사회 공헌, 개인정보 보호, 고객 안전

**지배구조 (G) 계열**: 이사회 거버넌스, 윤리경영, 부패 방지, 리스크 관리, 내부 통제, 이해관계자 참여

**표준/평가 (교차)**: 중대성 평가, ESG 공시, 비재무 보고, 지속가능금융, 그린워싱 방지, 탄소국경조정

---

## 파일 타입 분포

전체 15개 문서의 타입 분포:
- PDF: 5-6개 (외부 표준, 공식 보고서)
- DOCX: 5-6개 (내부 문서, 초안, 규정)
- XLSX: 2개 (데이터, 매트릭스)
- PPTX: 1개 (로드맵)
- TXT: 0-1개

---

## 관계 네트워크 설계 원칙

문서 간 관계가 풍부해야 온톨로지 패널이 의미있다:
- 각 문서는 최소 1개, 최대 4개의 `related_documents` 보유
- VERSION_OF 관계: SR 2023 ↔ SR 2024
- REFERENCES 관계: SR 2024 → KCGS 평가기준서
- SAME_TOPIC 관계: 환경정책 ↔ TCFD 보고서 (기후변화)
- MAPPED_STANDARD 관계: 각 문서 → 관련 표준 문서

---

## current_user

```json
{
  "name": "김대리",
  "team": "ESG팀",
  "company": "한화시스템"
}
```

---

## 완료 확인

- [ ] mock.json에 문서 15개 존재
- [ ] mock.json에 개념 30개 존재
- [ ] 모든 문서의 필수 필드 누락 없음
- [ ] 모든 문서에 최소 1개 관련 문서 존재
- [ ] category_id가 categories의 실제 id와 매칭
- [ ] concepts[].id가 concepts 배열의 실제 id와 매칭
- [ ] related_documents[].id가 documents의 실제 id와 매칭
- [ ] 문서명이 ESG 실무자에게 현실적으로 느껴지는 수준
