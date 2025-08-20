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