import React, { useState } from "react";
import { useStringCalculator } from "../customHooks/useStringCalculator";
import "./StringCalculator.css";

const StringCalculator: React.FC = () => {
  const [input, setInput] = useState("");
  const { result, error, calculate } = useStringCalculator();

  const handleCalculate = () => {
    calculate(input);
  };

  return (
    <div className="calculator-container">
      <h1 className="calculator-title">String Calculator</h1>

      <div className="input-wrapper">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="calculator-input"
          placeholder="Enter comma separated numbers"
          data-testid="calculator-input"
        />
      </div>

      <button
        onClick={handleCalculate}
        className="calculate-button"
        data-testid="calculate-button"
      >
        Calculate
      </button>

      <div className="result">
        <strong>Result:</strong> <span data-testid="result">{result}</span>
      </div>
      {error && (
        <div className="error-message" data-testid="error-message">
          {error}
        </div>
      )}
    </div>
  );
};

export default StringCalculator;
