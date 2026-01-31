import { useState } from "react";

export const useCounter = (amount: number = 0) => {
  const [counter, setCounter] = useState<number>(amount);

  const increment = () => {
    setCounter(counter + 1);
  };

  const decrement = () => {
    if (counter <= 1) return;
    setCounter(counter - 1);
  };


  return {
    counter,
    increment,
    decrement
  }
}
