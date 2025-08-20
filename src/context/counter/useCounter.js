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
