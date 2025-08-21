# Tailwind

## 1. 설치

- 안정화 버전으로 진행

```bash
npm i -D tailwindcss@3.4.10 postcss@8.4.38 autoprefixer@10.4.20
```

- 만약 prettier 가 세팅 되었다면 추가 설치 필요

```bash
npm i -D prettier@3.3.3 prettier-plugin-tailwindcss@0.6.8
```

## 2. 기본 환경 파일 자동 생성

```bash
npx tailwindcss init -p
```

## 3. 생성 된 파일 살펴보기

- tailwind.config.js : Tailwind 옵션, 기능 등 설정

```js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#4f46e5",
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
        },
      },
      boxShadow: {
        card: "0 2px 10px rgba(0,0,0,0.08)",
      },
      borderRadius: {
        xl2: "1rem",
      },
    },
  },
  plugins: [],
};
```

- postcss.config.js : 웹 브라우저에서의 호환성 세팅

## 4. index.css 설정

- Tailwind 사용하도록 설정

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* 프로젝트 공통 유틸(선택) */
:root {
  --app-max-w: 720px;
}

html,
body,
#root {
  height: 100%;
}

.container-app {
  @apply mx-auto max-w-[var(--app-max-w)] px-4;
}
```

## 5. index.css 사용 되었는지 확인

- main.jsx 에서 확인

```jsx
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css"; // tailwind 사용 시 반드시 설정 확인 해야함

createRoot(document.getElementById("root")).render(<App />);
```

## 6. 만약 적용이 되지 않는다면 ? (팁)

- VSCode 재실행