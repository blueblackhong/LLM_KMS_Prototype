# Agent: 프로젝트 초기 셋업

프로젝트 기반을 처음부터 끝까지 세팅한다. 이 에이전트 실행이 끝나면 `npm run dev`로 빈 3개 페이지가 라우팅되는 상태여야 한다.

---

## 실행 순서

### Step 1: 프로젝트 생성

```bash
cd C:/Dev/AIKM
npm create vite@latest esg-knowledge-prototype -- --template react
cd esg-knowledge-prototype
```

### Step 2: 의존성 설치

```bash
npm install
npm install react-router-dom lucide-react
npm install clsx tailwind-merge class-variance-authority
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

### Step 3: Tailwind 설정

`tailwind.config.js` 전체를 아래로 교체:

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

### Step 4: CSS 초기화

`src/index.css` 내용을 아래로 교체:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Pretendard",
    "Noto Sans KR", sans-serif;
}
```

### Step 5: 유틸리티 함수

`src/lib/utils.js` 생성:

```js
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
```

### Step 6: 빈 페이지 컴포넌트 생성

3개 파일을 `src/pages/`에 생성:

- `LibraryPage.jsx` — `<div>Library</div>` 반환
- `UploadPage.jsx` — `<div>Upload</div>` 반환
- `DetailPage.jsx` — `useParams()`로 `:id` 받아서 표시

### Step 7: App.jsx 라우팅 설정

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LibraryPage from "./pages/LibraryPage";
import UploadPage from "./pages/UploadPage";
import DetailPage from "./pages/DetailPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LibraryPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/documents/:id" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

### Step 8: main.jsx 정리

Vite 기본 생성된 `main.jsx`에서 불필요한 import 제거. `index.css`만 import.

### Step 9: 불필요한 파일 정리

삭제 대상:
- `src/App.css`
- `src/assets/react.svg`
- `public/vite.svg` (선택)

### Step 10: 폴더 구조 생성

```bash
mkdir -p src/components/ui
mkdir -p src/components/layout
mkdir -p src/components/library
mkdir -p src/components/upload
mkdir -p src/components/detail
mkdir -p src/data
mkdir -p src/lib
```

### Step 11: Git 초기화

```bash
git init
git add .
git commit -m "Setup: 프로젝트 초기화 (Vite + React + Tailwind + 라우팅)"
```

---

## 완료 확인

- [ ] `npm run dev` 실행 시 에러 없음
- [ ] `http://localhost:5173/` → "Library" 텍스트 표시
- [ ] `http://localhost:5173/upload` → "Upload" 텍스트 표시
- [ ] `http://localhost:5173/documents/doc-001` → "doc-001" 텍스트 표시
- [ ] 콘솔 에러 없음
- [ ] Git 첫 커밋 완료
