# 카운터 예제 (Context API / useReducer)

## 1. 기본 세팅

- App.jsx

```jsx
function App() {
  return <div>App</div>;
}

export default App;
```

## 2. 폴더 생성

- /src/contexts/counter 폴더 생성
- 예) /src/contexts/counter 폴더 생성
- 예) /src/contexts/counter 폴더 생성
- 예) /src/contexts/counter 폴더 생성

## 3. CounterContext.jsx 파일 생성

- /src/context/CounterContext.jsx 파일 생성

```jsx
import { createContext, useContext, useReducer } from "react";

// 1. 초기 상태값
const initialState = {
  count: 0,
};

// 2. Reducer 함수

// 2-1. 기본 함수 모양
// function reducer(state, action) {
//   switch (action.type) {
//     case "":
//       return;
//       default:
//   return state; // default 는 항상 state 임
//   }
// }
function reducer(state, action) {
  switch (action.type) {
    case "INCRENENT":
      return { ...state, count: state.count + 1 };
    case "DECREMENT":
      return { ...state, count: state.count - 1 };
    case "RESET":
      return { ...state, count: 0 };
    case "ADDNUM":
      return { ...state, count: state.count + action.payload };
    default:
      return state;
  }
}

// 3. context 생성
export const CounterContext = createContext();

// 4. Provider 생성
// 4-1. CounterProvider 를 App.jsx <CounterProvider>App</CounterProvider> 로 바꿔줌.

// 4-2. <CounterContext.Provider>{children}</CounterContext.Provider>; 에 value를 넣어줌.

// 4-3. export function CounterProvider({ children }) {
//   return <CounterContext.Provider value={0}>{children}</CounterContext.Provider>;
// } 4-2 완성형

// 4-4. const [] = useReducer(reducer); 넣어주기.

// 4-5. const [] = useReducer(reducer, initialState); initialState 넣어주기

// 4-6. const [state,dispatch] = useReducer(reducer, initialState);
// ?? [state,dispatch] 왜 들어감

// 4-7. value={{ state, dispatch }} 가 [] 안에 있는 게 들어감 (축약형으로 함.)
// export function CounterProvider({ children }) {
//  const [state, dispatch] = useReducer(reducer, initialState);
//   return (
//     <CounterContext.Provider value={{ state, dispatch }}>
//       {children}
//     </CounterContext.Provider>
//   );
// }

// 4-8. App.jsx
// import { CounterProvider } from "./Contexts/counter/CounterContext";

// const CounterComponent = () => {
//   return (
//     <div>
//       카운터지요 <button>5 증가</button>
//     </div>
//   );
// };

// function App() {
//   return (
//     <CounterProvider>
//       <CounterComponent />
//       {/* 다른 파일로 만들기 귀찮아서 CounterComponent 를 위에 하나 만들어주고 연결함. jsx 파일이라고 생각하면 된다. */}
//     </CounterProvider>
//   );
// }

// export default App;

export function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // 5-3. value 로 추가해줌
  const value = {
    v: state.count,
    increment: () => dispatch({ type: "INCREMENT" }),
    decrement: () => dispatch({ type: "DECREMENT" }),
    reset: () => dispatch({ type: "RESET" }),
    add: a => dispatch({ type: "ADDNUM", payload: a }),
  };
  return (
    <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
  );
}

// 5. Custom Hook

// 5-1. 하단 기본 구조
// export function useCounter() {
//   const ctx = useContext(CounterContext);
//   return ctx;
// }

// 5-2. App.jsx
// import { CounterProvider, useCounter } from "./Contexts/counter/CounterContext";

// const CounterComponent = () => {
//   useCounter();

//   return (
//     <div>
//       카운터지요 <button>5 증가</button>
//     </div>
//   );
// };

// function App() {
//   return (
//     <CounterProvider>
//       <CounterComponent />
//       {/* 다른 파일로 만들기 귀찮아서 CounterComponent 를 위에 하나 만들어주고 연결함. jsx 파일이라고 생각하면 된다. */}
//     </CounterProvider>
//   );
// }

// export default App;

// 5-4. value 값을 <CounterContext.Provider value={{ state, dispatch }}> 대신 value로 줌. (하단 5-3 참조)
//
//   return (
//     <CounterContext.Provider value={value}>
//       {children}
//     </CounterContext.Provider>

// 5.5 App.jsx로 가서 수정해줌.
// const CounterComponent = () => {
//   const { v, add } = useCounter();

//   return (
//     <div>
//       {v} 카운터지요 <button onClick={() => add(5)}>5 증가</button>
//     </div>
//   );
// };

export function useCounter() {
  const ctx = useContext(CounterContext);
  return ctx;
}
```

- App.jsx

```jsx
import { CounterProvider, useCounter } from "./Contexts/counter/CounterContext";

const CounterComponent = () => {
  const { v, add } = useCounter();

  return (
    <div>
      {v} 카운터지요 <button onClick={() => add(5)}>5 증가</button>
    </div>
  );
};

function App() {
  return (
    <CounterProvider>
      <CounterComponent />
      {/* 다른 파일로 만들기 귀찮아서 CounterComponent 를 위에 하나 만들어주고 연결함. jsx 파일이라고 생각하면 된다. */}
    </CounterProvider>
  );
}

export default App;
```

## 4. 파일 분리

- /src/components/counter/initialState.js

```js
// 1. export
export const initialState = {
  count: 0,
};
```

- /src/components/counter/reducer.js

```js
// 2. export
export function reducer(state, action) {
  switch (action.type) {
    case "INCRENENT":
      return { ...state, count: state.count + 1 };
    case "DECREMENT":
      return { ...state, count: state.count - 1 };
    case "RESET":
      return { ...state, count: 0 };
    case "ADDNUM":
      return { ...state, count: state.count + action.payload };
    default:
      return state;
  }
}
```

- /src/components/counter/constants.js

```js
// 3. export 하고, ACTIONS 를 만듦.
export const ACTIONS = {
  INCRENENT: "INCRENENT",
  DECREMENT: "DECREMENT",
  RESET: "RESET",
  ADDNUM: "ADDNUM",
};
// 3-1. 바꾸고 counterContext.jsx 가서 이렇게 바꿔주기

// function reducer(state, action) {
//   switch (action.type) {
//     case ACTIONS.INCREMENT:
//       return { ...state, count: state.count + 1 };
//     case ACTIONS.DECREMENT:
//       return { ...state, count: state.count - 1 };
//     case ACTIONS.RESET:
//       return { ...state, count: 0 };
//     case ACTIONS.ADDNUM:
//       return { ...state, count: state.count + action.payload };
//     default:
//       return state;
//   }
// }
```

- /src/components/counter/actions.js

```js
import { ACTIONS } from "./constants";

// 4. 수기임. action 정리 (변수에 Action 붙였음)
export const incrementAction = () => ({ type: ACTIONS.INCRENENT });
export const decrementAction = () => ({ type: ACTIONS.DECREMENT });
export const resetAction = () => ({ type: ACTIONS.RESET });
export const addnumAction = a => ({ type: ACTIONS.ADDNUM, payload: a });
```

- /src/components/counter/context.jsx

```js
import { createContext, useReducer } from "react";

import { reducer } from "./reducer";
import { initialState } from "./initialState";
import {
  addnumAction,
  decrementAction,
  incrementAction,
  resetAction,
} from "./actions";

// 5. 하단 수기 작성

// 5-1. context 생성
export const CounterContext = createContext();

// 5-2. provider 생성
export function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = {
    v: state.count,
    increment: () => dispatch(incrementAction()),
    decrement: () => dispatch(decrementAction()),
    reset: () => dispatch(resetAction()),
    add: a => dispatch(addnumAction(a)),
  };
  return (
    <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
  );
}
```

- /src/components/counter/useCounter.js <!-- custom hook -->

```js
// 6. 수기 작성 or CounterContext.jsx 에서 훔쳐오기!

import { useContext } from "react";
import { CounterContext } from "./context";

export function useCounter() {
  const ctx = useContext(CounterContext);

  // 6-1. if문 추가
  if (!ctx) {
    throw new Error("ERROR");
  }
  return ctx;
}
```

- App.jsx

```jsx
// 7. 다 나누면 하단 import 주소 상단 처럼 바꿔주기
// import { CounterProvider, useCounter } from "./contexts/counter/CounterContext";
import { CounterProvider } from "./context/counter/context";
import { useCounter } from "./context/counter/useCounter";

const CounterComponent = () => {
  const { v, add } = useCounter();

  return (
    <div>
      {v} 카운터지요 <button onClick={() => add(5)}>5 증가</button>
    </div>
  );
};

function App() {
  return (
    <CounterProvider>
      <CounterComponent />
      {/* 다른 파일로 만들기 귀찮아서 CounterComponent 를 위에 하나 만들어주고 연결함. jsx 파일이라고 생각하면 된다. */}
    </CounterProvider>
  );
}

export default App;
```

# 테마 설정 예제

- /src/context/ThemeContext.jsx

```jsx
import { createContext, useContext, useReducer } from "react";

// 1. 초기값
const initialState = {
  theme: "white",
};
// 2. 리듀서
function reducer(state, action) {
  switch (action.type) {
    case "BLACK":
      return { ...state, theme: "black" };
    case "GREEN":
      return { ...state, theme: "green" };
    case "BASIC":
      return { ...state, theme: "white" };
    default:
      return state;
  }
}
// 3. 컨텍스트
const ThemeContext = createContext();
// 4. 프로바이더
export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = {
    theme: state.theme,
    blackTheme: () => dispatch({ type: "BLACK" }),
    greenTheme: () => dispatch({ type: "GREEN" }),
    basicTheme: () => dispatch({ type: "BASIC" }),
  };
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
// 5. 커스텀 훅
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("테마 컨텍스트가 없습니다.");
  }
  return ctx;
}
```

- App.jsx

```jsx
// 7. 다 나누면 하단 import 주소 상단 처럼 바꿔주기
// import { CounterProvider, useCounter } from "./contexts/counter/CounterContext";
import { CounterProvider } from "./context/counter/context";
import { useCounter } from "./context/counter/useCounter";
import { ThemeProvider, useTheme } from "./context/theme/ThemeContext";

const ThemeComponent = () => {
  const { theme, blackTheme, greenTheme, basicTheme } = useTheme();

  return (
    <div>
      <p>현재 테마: {theme}</p>
      <button onClick={blackTheme}>블랙 테마</button>
      <button onClick={greenTheme}>그린 테마</button>
      <button onClick={basicTheme}>화이트 테마</button>
    </div>
  );
};

const CounterComponent = () => {
  const { v, add } = useCounter();

  return (
    <div>
      {v} 카운터지요 <button onClick={() => add(5)}>5 증가</button>
    </div>
  );
};

function App() {
  return (
    <div>
      <ThemeProvider>
        <ThemeComponent />
        <CounterProvider>
          <CounterComponent />
          {/* 다른 파일로 만들기 귀찮아서 CounterComponent 를 위에 하나 만들어주고 연결함. jsx 파일이라고 생각하면 된다. */}
        </CounterProvider>
      </ThemeProvider>
    </div>
  );
}

export default App;
```
