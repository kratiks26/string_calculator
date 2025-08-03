import { useState } from "react";

export function useStringCalculator() {
  const [result, setResult] = useState<number>(0);
  const [error, setError] = useState<string>("");

  const calculate = (input: string) => {
    try {
      setError("");
      setResult(add(input));
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
        setResult(0);
      }
    }
  };

  return { result, error, calculate };
}

function add(str: string): number {
  if (str.trim() === "") return 0;

  let total = 0;
  const negatives: number[] = [];
  const numbers = str.match(/-?\d+/g)?.map(Number) || [];

  numbers.forEach((num) => {
    if (num < 0) {
      negatives.push(num);
    } else {
      total += num;
    }
  });

  if (negatives.length > 0) {
    throw new Error(`negative numbers not allowed ${negatives.join(",")}`);
  }
  return total;
}
