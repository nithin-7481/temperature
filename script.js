const input = document.getElementById("inputTemp");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const result = document.getElementById("result");
const historyList = document.getElementById("historyList");
const toggleDark = document.getElementById("toggleDark");

// Auto convert
input.addEventListener("input", convert);
fromUnit.addEventListener("change", convert);
toUnit.addEventListener("change", convert);

function convert() {
  let value = parseFloat(input.value);
  if (isNaN(value)) {
    result.innerText = "--";
    return;
  }

  let original = value;

  // to Celsius
  if (fromUnit.value === "F") value = (value - 32) * 5/9;
  if (fromUnit.value === "K") value = value - 273.15;

  // to target
  let final;
  if (toUnit.value === "F") final = (value * 9/5) + 32;
  else if (toUnit.value === "K") final = value + 273.15;
  else final = value;

  final = final.toFixed(2);
  result.innerText = `${final} °${toUnit.value}`;

  addToHistory(original, final);
}

// History
function addToHistory(from, to) {
  const li = document.createElement("li");
  li.textContent = `${from}°${fromUnit.value} → ${to}°${toUnit.value}`;
  historyList.prepend(li);

  if (historyList.children.length > 5) {
    historyList.removeChild(historyList.lastChild);
  }
}

// Dark mode
toggleDark.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});