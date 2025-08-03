import { render, fireEvent, screen } from "@testing-library/react";
import StringCalculator from "../components/StringCalculator";

describe("StringCalculator UI", () => {
  beforeEach(() => {
    render(<StringCalculator />);
  });

  const typeAndClick = (input: string) => {
    const inputField = screen.getByTestId("calculator-input");
    const button = screen.getByTestId("calculate-button");

    fireEvent.change(inputField, { target: { value: input } });
    fireEvent.click(button);
  };

  test("renders correctly", () => {
    expect(screen.getByText("String Calculator")).toBeInTheDocument();
  });

  test("calculates sum of comma-separated values", () => {
    typeAndClick("1,2");
    expect(screen.getByTestId("result").textContent).toBe("3");
  });

  test("supports custom delimiter ;", () => {
    typeAndClick("//;\n1;2");
    expect(screen.getByTestId("result").textContent).toBe("3");
  });

  test("supports multiple custom delimiters [*][%]", () => {
    typeAndClick("//[*][%]\n1*2%3");
    expect(screen.getByTestId("result").textContent).toBe("6");
  });

  test("shows error for single negative number", () => {
    typeAndClick("1,-2,3");
    expect(screen.getByTestId("error-message").textContent).toContain(
      "negative numbers not allowed -2"
    );
  });

  test("shows error for multiple negative numbers", () => {
    typeAndClick("-1,-2,3");
    expect(screen.getByTestId("error-message").textContent).toContain(
      "negative numbers not allowed -1,-2"
    );
  });

  test("returns 0 for empty input", () => {
    typeAndClick("");
    expect(screen.getByTestId("result").textContent).toBe("0");
  });
});
