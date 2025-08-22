# react-router-dom

## 1. 설치

- vercel 에 배포 예정이므로 안정버전 설치
- v6.x 설치

```bash
npm i react-router-dom@6.30.1
```

## 2. 폴더 및 파일 구조

- `/src/pages` 폴더 생성
- /src/pages/TodoReadPage.jsx 파일 생성
- /src/pages/TodoEditPage.jsx 파일 생성
- /src/pages/TodoListPage.jsx 파일 생성
- /src/pages/TodoWritePage.jsx 파일 생성
- /src/pages/NotFound.jsx 파일 생성
- /src/pages/HomePage.jsx 파일 생성

## 3. Vite 프로젝트에서 Route 세팅하기

- CRA 버전은 index.jsx 가 존재함
- Vite 버전은 main.jsx 가 있음
- main.jsx에 세팅해도 되지만, 해당 수업에선 App.jsx에 세팅함. (App.jsx에 만드는 것을 권장함)
