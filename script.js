const usdButton = document.getElementById("dollarBtn");
const eurButton = document.getElementById("euroBtn");
const resetButton = document.getElementById("resetBtn");
const amountInput = document.getElementById("amount");
const resultLabel = document.getElementById("result");

usdButton.onclick = function () {
  currency = "USD";
  calculateResult();
};

eurButton.onclick = function () {
  currency = "EUR";
  calculateResult();
};
resetButton.onclick = reset;

function calculateResult() {
  const amount = amountInput.value;
  if (currency === "USD") {
    result = amount * 0.021;
    resultLabel.textContent = `Result: ${result.toFixed(2)} USD`;
  } else if (currency === "EUR") {
    result = amount * 0.019;
    resultLabel.textContent = `Result: ${result.toFixed(2)} EUR`;
  }
}

function reset() {
  amountInput.value = "";
  resultLabel.textContent = "Result: ";
}
