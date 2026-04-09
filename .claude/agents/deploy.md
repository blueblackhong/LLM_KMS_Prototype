# Agent: 빌드 / 배포 / 검증

프로토타입을 GitHub에 push하고 Vercel로 배포한다. 최종 URL이 공개 접근 가능해야 한다.

---

## Step 1: 빌드 확인

```bash
cd C:/Dev/AIKM/esg-knowledge-prototype
npm run build
```

- 에러 없이 `dist/` 폴더 생성 확인
- 빌드 경고(warning) 확인 후 필요 시 수정
- `npm run preview`로 프로덕션 빌드 로컬 확인

---

## Step 2: README.md 작성

`README.md` 포함 내용:

```markdown
# ESG AI Knowledge Platform — Prototype

ESG 문서 지식 관리 플랫폼의 데모 프로토타입.
"Claude 프로젝트 팀 버전 + 온톨로지 강화" 컨셉 시각화.

## 기술 스택
- React 18 + Vite
- Tailwind CSS + shadcn/ui
- Mock 데이터 기반 (백엔드 없음)

## 로컬 실행
npm install
npm run dev

## 화면 구성
- **Library** (`/`): 팀 문서 저장소
- **Upload** (`/upload`): AI 온톨로지 자동 추출 체험
- **Detail** (`/documents/:id`): 문서 지식망 시각화
```

---

## Step 3: GitHub Push

```bash
git add .
git commit -m "Deploy: 프로토타입 완성 및 배포 준비"

# GitHub 레포 생성 후
git remote add origin https://github.com/[username]/esg-knowledge-prototype.git
git branch -M main
git push -u origin main
```

---

## Step 4: Vercel 배포

1. https://vercel.com 에서 GitHub 계정으로 로그인
2. "Import Project" → GitHub 레포 선택
3. Framework Preset: Vite 자동 감지
4. Deploy 클릭
5. 약 1-2분 후 URL 발급

예상 URL: `https://esg-knowledge-prototype.vercel.app`

---

## Step 5: 배포 후 검증 체크리스트

| 항목 | 확인 |
|---|---|
| 공개 URL 접속 가능 | [ ] |
| Library 화면 정상 로딩 | [ ] |
| 카테고리 트리 클릭 필터링 작동 | [ ] |
| 검색바 작동 | [ ] |
| 문서 카드 클릭 → Detail 이동 | [ ] |
| Upload 버튼 → Upload 페이지 이동 | [ ] |
| 드래그앤드롭 작동 | [ ] |
| 분석 애니메이션 정상 | [ ] |
| 분석 결과 패널 표시 | [ ] |
| "라이브러리에 저장" 작동 | [ ] |
| Detail 3단 레이아웃 정상 | [ ] |
| 온톨로지 패널 표시 | [ ] |
| 개념 클릭 팝오버 작동 | [ ] |
| 연관 문서 클릭 → 다른 Detail 이동 | [ ] |
| 새로고침 후에도 mock 데이터 정상 | [ ] |
| 1280px에서 깨지지 않음 | [ ] |
| 콘솔 에러 없음 | [ ] |

---

## Step 6: SPA 라우팅 설정

Vercel에서 SPA 라우팅을 위해 프로젝트 루트에 `vercel.json` 생성:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

이 설정이 없으면 `/upload`나 `/documents/:id` 직접 접근 시 404 발생.

---

## 최종 산출물

- [ ] 공개 URL (Vercel)
- [ ] GitHub 레포 링크
- [ ] README.md
- [ ] 데모 시나리오 3분 내 완주 확인
