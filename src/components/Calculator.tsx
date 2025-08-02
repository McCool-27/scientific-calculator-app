import { useState } from "react";
import { CalculatorButton } from "./CalculatorButton";
import { Card } from "@/components/ui/card";

export const Calculator = () => {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [isRadians, setIsRadians] = useState(true);
  const [memory, setMemory] = useState(0);

  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setExpression(expression + num);
      setWaitingForNewValue(false);
    } else {
      const newDisplay = display === "0" ? num : display + num;
      setDisplay(newDisplay);
      if (expression === "" || expression === "0") {
        setExpression(num);
      } else if (waitingForNewValue) {
        setExpression(expression + num);
      } else {
        setExpression(expression.replace(/\d+\.?\d*$/, newDisplay));
      }
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay("0.");
      setExpression(expression + "0.");
      setWaitingForNewValue(false);
    } else if (display.indexOf(".") === -1) {
      const newDisplay = display + ".";
      setDisplay(newDisplay);
      setExpression(expression.replace(/\d+\.?\d*$/, newDisplay));
    }
  };

  const clear = () => {
    setDisplay("0");
    setExpression("");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
      setExpression(expression + " " + nextOperation + " ");
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(newValue);
      setExpression(expression + " " + nextOperation + " ");
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string) => {
    switch (operation) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "×":
        return firstValue * secondValue;
      case "÷":
        return firstValue / secondValue;
      case "^":
        return Math.pow(firstValue, secondValue);
      case "mod":
        return firstValue % secondValue;
      default:
        return secondValue;
    }
  };

  const performScientificFunction = (func: string) => {
    const value = parseFloat(display);
    let result: number;
    let functionName = func;

    switch (func) {
      case "sin":
        result = Math.sin(isRadians ? value : (value * Math.PI) / 180);
        break;
      case "cos":
        result = Math.cos(isRadians ? value : (value * Math.PI) / 180);
        break;
      case "tan":
        result = Math.tan(isRadians ? value : (value * Math.PI) / 180);
        break;
      case "ln":
        result = Math.log(value);
        break;
      case "log":
        result = Math.log10(value);
        break;
      case "√":
        result = Math.sqrt(value);
        functionName = "√";
        break;
      case "x²":
        result = value * value;
        functionName = "²";
        break;
      case "1/x":
        result = 1 / value;
        functionName = "1/";
        break;
      case "!":
        result = factorial(value);
        functionName = "!";
        break;
      case "π":
        result = Math.PI;
        setExpression(expression === "" || expression === "0" ? "π" : expression.replace(/\d+\.?\d*$/, "π"));
        setDisplay(String(result));
        setWaitingForNewValue(true);
        return;
      case "e":
        result = Math.E;
        setExpression(expression === "" || expression === "0" ? "e" : expression.replace(/\d+\.?\d*$/, "e"));
        setDisplay(String(result));
        setWaitingForNewValue(true);
        return;
      default:
        result = value;
    }

    // Update expression to show the function applied
    if (func === "√") {
      setExpression(expression.replace(/\d+\.?\d*$/, `√(${value})`));
    } else if (func === "x²") {
      setExpression(expression.replace(/\d+\.?\d*$/, `(${value})²`));
    } else if (func === "1/x") {
      setExpression(expression.replace(/\d+\.?\d*$/, `1/(${value})`));
    } else if (func === "!") {
      setExpression(expression.replace(/\d+\.?\d*$/, `(${value})!`));
    } else {
      setExpression(expression.replace(/\d+\.?\d*$/, `${func}(${value})`));
    }

    setDisplay(String(result));
    setWaitingForNewValue(true);
  };

  const factorial = (n: number): number => {
    if (n < 0 || !Number.isInteger(n)) return NaN;
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
  };

  const handleMemory = (action: string) => {
    const value = parseFloat(display);
    switch (action) {
      case "MC":
        setMemory(0);
        break;
      case "MR":
        setDisplay(String(memory));
        setWaitingForNewValue(true);
        break;
      case "M+":
        setMemory(memory + value);
        break;
      case "M-":
        setMemory(memory - value);
        break;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setExpression(expression + " = " + String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const deleteLast = () => {
    if (display.length > 1) {
      const newDisplay = display.slice(0, -1);
      setDisplay(newDisplay);
      setExpression(expression.replace(/\d+\.?\d*$/, newDisplay));
    } else {
      setDisplay("0");
      setExpression(expression.replace(/\d+\.?\d*$/, "0"));
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <Card className="p-6 bg-card border-border shadow-2xl">
        {/* Display */}
        <div className="mb-4 p-4 bg-calc-display rounded-lg shadow-display">
          {/* Expression display */}
          <div className="text-right text-sm text-muted-foreground mb-2 min-h-[20px] overflow-hidden">
            {expression}
          </div>
          {/* Current value display */}
          <div className="text-right text-3xl font-mono text-foreground overflow-hidden">
            {display}
          </div>
          {/* Status indicators */}
          <div className="text-right text-sm text-muted-foreground mt-1">
            {isRadians ? "RAD" : "DEG"} {memory !== 0 && "| M"}
          </div>
        </div>

        {/* Scientific Functions Row */}
        <div className="grid grid-cols-5 gap-2 mb-3">
          <CalculatorButton variant="scientific" onClick={() => performScientificFunction("sin")}>
            sin
          </CalculatorButton>
          <CalculatorButton variant="scientific" onClick={() => performScientificFunction("cos")}>
            cos
          </CalculatorButton>
          <CalculatorButton variant="scientific" onClick={() => performScientificFunction("tan")}>
            tan
          </CalculatorButton>
          <CalculatorButton variant="scientific" onClick={() => performScientificFunction("ln")}>
            ln
          </CalculatorButton>
          <CalculatorButton variant="scientific" onClick={() => performScientificFunction("log")}>
            log
          </CalculatorButton>
        </div>

        {/* Advanced Functions Row */}
        <div className="grid grid-cols-5 gap-2 mb-3">
          <CalculatorButton variant="scientific" onClick={() => performScientificFunction("√")}>
            √
          </CalculatorButton>
          <CalculatorButton variant="scientific" onClick={() => performScientificFunction("x²")}>
            x²
          </CalculatorButton>
          <CalculatorButton variant="operator" onClick={() => performOperation("^")}>
            x^y
          </CalculatorButton>
          <CalculatorButton variant="scientific" onClick={() => performScientificFunction("1/x")}>
            1/x
          </CalculatorButton>
          <CalculatorButton variant="scientific" onClick={() => performScientificFunction("!")}>
            n!
          </CalculatorButton>
        </div>

        {/* Constants and Memory Row */}
        <div className="grid grid-cols-5 gap-2 mb-3">
          <CalculatorButton variant="scientific" onClick={() => performScientificFunction("π")}>
            π
          </CalculatorButton>
          <CalculatorButton variant="scientific" onClick={() => performScientificFunction("e")}>
            e
          </CalculatorButton>
          <CalculatorButton variant="operator" onClick={() => setIsRadians(!isRadians)}>
            {isRadians ? "DEG" : "RAD"}
          </CalculatorButton>
          <CalculatorButton variant="operator" onClick={() => performOperation("mod")}>
            mod
          </CalculatorButton>
          <CalculatorButton variant="clear" onClick={clear}>
            C
          </CalculatorButton>
        </div>

        {/* Memory Functions Row */}
        <div className="grid grid-cols-5 gap-2 mb-3">
          <CalculatorButton variant="memory" onClick={() => handleMemory("MC")}>
            MC
          </CalculatorButton>
          <CalculatorButton variant="memory" onClick={() => handleMemory("MR")}>
            MR
          </CalculatorButton>
          <CalculatorButton variant="memory" onClick={() => handleMemory("M+")}>
            M+
          </CalculatorButton>
          <CalculatorButton variant="memory" onClick={() => handleMemory("M-")}>
            M-
          </CalculatorButton>
          <CalculatorButton variant="operator" onClick={deleteLast}>
            ⌫
          </CalculatorButton>
        </div>

        {/* Main Calculator Grid */}
        <div className="grid grid-cols-4 gap-3">
          {/* Row 1 */}
          <CalculatorButton onClick={() => inputNumber("7")}>
            7
          </CalculatorButton>
          <CalculatorButton onClick={() => inputNumber("8")}>
            8
          </CalculatorButton>
          <CalculatorButton onClick={() => inputNumber("9")}>
            9
          </CalculatorButton>
          <CalculatorButton variant="operator" onClick={() => performOperation("÷")}>
            ÷
          </CalculatorButton>

          {/* Row 2 */}
          <CalculatorButton onClick={() => inputNumber("4")}>
            4
          </CalculatorButton>
          <CalculatorButton onClick={() => inputNumber("5")}>
            5
          </CalculatorButton>
          <CalculatorButton onClick={() => inputNumber("6")}>
            6
          </CalculatorButton>
          <CalculatorButton variant="operator" onClick={() => performOperation("×")}>
            ×
          </CalculatorButton>

          {/* Row 3 */}
          <CalculatorButton onClick={() => inputNumber("1")}>
            1
          </CalculatorButton>
          <CalculatorButton onClick={() => inputNumber("2")}>
            2
          </CalculatorButton>
          <CalculatorButton onClick={() => inputNumber("3")}>
            3
          </CalculatorButton>
          <CalculatorButton variant="operator" onClick={() => performOperation("-")}>
            -
          </CalculatorButton>

          {/* Row 4 */}
          <CalculatorButton size="wide" onClick={() => inputNumber("0")}>
            0
          </CalculatorButton>
          <CalculatorButton onClick={inputDecimal}>
            .
          </CalculatorButton>
          <CalculatorButton variant="operator" onClick={() => performOperation("+")}>
            +
          </CalculatorButton>

          {/* Row 5 */}
          <CalculatorButton variant="equals" size="wide" className="col-span-2" onClick={handleEquals}>
            =
          </CalculatorButton>
        </div>
      </Card>
    </div>
  );
};