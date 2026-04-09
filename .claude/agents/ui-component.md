# Agent: shadcn/ui 컴포넌트 생성

shadcn/ui 컴포넌트를 수동 복사 방식으로 `src/components/ui/`에 생성한다. CLI(`npx shadcn-ui`)를 사용하지 않고, 각 컴포넌트를 직접 작성한다.

---

## 필수 규칙

- 모든 컴포넌트는 `src/components/ui/` 경로에 `.jsx` 확장자로 생성
- `cn()` 유틸리티를 `@/lib/utils`에서 import (Vite alias 설정 필요 시 상대 경로 사용)
- `class-variance-authority`의 `cva` 함수로 variant 정의
- `React.forwardRef` 사용
- 각 컴포넌트는 `export { ComponentName }` 형태로 named export

---

## 생성할 컴포넌트 목록

### 1. Button (`button.jsx`)

Variants:
- `variant`: default, secondary, outline, ghost, destructive, link
- `size`: default, sm, lg, icon

### 2. Card (`card.jsx`)

서브 컴포넌트: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter

### 3. Badge (`badge.jsx`)

Variants:
- `variant`: default, secondary, outline, destructive

### 4. Input (`input.jsx`)

기본 텍스트 입력. `className` 병합 지원.

### 5. Dialog (`dialog.jsx`)

서브 컴포넌트: Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter
- `@radix-ui/react-dialog` 의존성 필요. 사용 시점에 `npm install @radix-ui/react-dialog` 실행

### 6. Tabs (`tabs.jsx`)

서브 컴포넌트: Tabs, TabsList, TabsTrigger, TabsContent
- `@radix-ui/react-tabs` 의존성 필요

### 7. ScrollArea (`scroll-area.jsx`)

- `@radix-ui/react-scroll-area` 의존성 필요

### 8. Separator (`separator.jsx`)

- `@radix-ui/react-separator` 의존성 필요

### 9. DropdownMenu (`dropdown-menu.jsx`)

서브 컴포넌트: DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator
- `@radix-ui/react-dropdown-menu` 의존성 필요

### 10. Popover (`popover.jsx`)

서브 컴포넌트: Popover, PopoverTrigger, PopoverContent
- `@radix-ui/react-popover` 의존성 필요

---

## Radix UI 의존성 일괄 설치

컴포넌트 생성 전에 한 번에 설치:

```bash
npm install @radix-ui/react-dialog @radix-ui/react-tabs @radix-ui/react-scroll-area @radix-ui/react-separator @radix-ui/react-dropdown-menu @radix-ui/react-popover
```

---

## cn() import 경로

Vite에서 `@` alias를 설정하지 않았다면, 상대 경로를 사용:

```js
import { cn } from "../../lib/utils";
```

`vite.config.js`에 alias 추가 시:

```js
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

---

## 스타일 기준

- shadcn/ui 기본 스타일 유지하되, 프로젝트 디자인 토큰(CLAUDE.md 참조)과 호환되도록
- `tailwind.config.js`에 정의된 커스텀 색상 사용
- 기본 border-radius: `rounded-md`
- 기본 transition: `transition-colors`

---

## 완료 확인

- [ ] 10개 컴포넌트 파일 모두 `src/components/ui/`에 존재
- [ ] 각 컴포넌트를 import해서 빈 페이지에 렌더링 시 에러 없음
- [ ] `npm run dev` 콘솔 에러 없음
