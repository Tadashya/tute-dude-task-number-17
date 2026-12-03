// Promise-based division function using an arrow function.
const divide = (firstNumber, secondNumber) => {
  return new Promise((resolve, reject) => {
    if (typeof firstNumber !== "number" || typeof secondNumber !== "number" ||
        !Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
      reject(new Error("Please provide two valid numbers."));
      return;
    }
    if (secondNumber === 0) {
      reject(new Error("Division by zero is not allowed."));
      return;
    }
    resolve(firstNumber / secondNumber);
  });
};

// Six test cases: successful divisions and division by zero.
const testCases = [
  { first: 10, second: 2 },
  { first: 10, second: 0 },
  { first: 25, second: 5 },
  { first: 9, second: 3 },
  { first: 7, second: 2 },
  { first: -12, second: 4 }
];

const resultsContainer = document.getElementById("results");

const runExamples = async () => {
  resultsContainer.innerHTML = "";
  for (let index = 0; index < testCases.length; index += 1) {
    const { first, second } = testCases[index];
    const example = document.createElement("section");
    example.className = "example";
    const heading = document.createElement("h3");
    heading.textContent = `Example ${index + 1}`;
    const list = document.createElement("ul");
    const operation = document.createElement("li");
    operation.textContent = `Dividing ${first} by ${second}...`;
    const outcome = document.createElement("li");
    list.append(operation, outcome);
    example.append(heading, list);
    resultsContainer.append(example);
    try {
      const result = await divide(first, second);
      outcome.textContent = `Result: ${result}`;
      outcome.className = "result";
    } catch (error) {
      outcome.textContent = `Error: ${error.message}`;
      outcome.className = "error";
    }
  }
};
runExamples();
