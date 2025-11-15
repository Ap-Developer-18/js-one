class PercentageCalculator {
  constructor(app) {
    this.app = app;

    this.optionBox = document.createElement("ul");
    this.optionBox.classList.add("option-box");

    this.optionElements = [];

    this.options = [
      "x is what % of y",
      "y is what % of x",
      "x is how much % more or less than y",
      "y is how much % more or less than x",
    ];

    this.options.forEach((text) => {
      let li = document.createElement("li");
      li.innerText = text;
      this.optionBox.appendChild(li);
      this.optionElements.push(li);
    });

    this.optionElements.forEach((li) => {
      li.addEventListener("click", () => {
        this.selected = li.innerText;
        this.inputBox();
      });
    });

    this.app.appendChild(this.optionBox);
  }

  inputBox() {
    this.optionBox.style.display = "none";

    this.inputBoxContainer = document.createElement("form");
    this.inputBoxContainer.classList.add("input-box");

    this.inputBoxContainer.addEventListener("submit", (e) => {
      e.preventDefault();
      this.calculatePercentage();
    });

    this.app.appendChild(this.inputBoxContainer);
    this.renderInputBox();
  }

  renderInputBox() {
    let lableOfX = document.createElement("p");
    lableOfX.innerText = "Enter the value of x";

    this.inputX = document.createElement("input");
    this.inputX.classList.add("input-value");
    this.inputX.setAttribute("placeholder", "Enter the value of x ");
    this.inputX.setAttribute("type", "number");

    let lableOfY = document.createElement("p");
    lableOfY.innerText = "Enter the value of y";

    this.inputY = document.createElement("input");
    this.inputY.classList.add("input-value");
    this.inputY.setAttribute("placeholder", "Enter the value of y");
    this.inputY.setAttribute("type", "number");

    this.saveBtn = document.createElement("button");
    this.saveBtn.innerText = "Calculate";

    this.resultBox = document.createElement("p");
    this.resultBox.classList.add("result");

    this.inputBoxContainer.appendChild(lableOfX);
    this.inputBoxContainer.appendChild(this.inputX);
    this.inputBoxContainer.appendChild(lableOfY);
    this.inputBoxContainer.appendChild(this.inputY);
    this.inputBoxContainer.appendChild(this.saveBtn);
    this.inputBoxContainer.appendChild(this.resultBox);
  }

  calculatePercentage() {
    let x = parseFloat(this.inputX.value);
    let y = parseFloat(this.inputY.value);

    if (isNaN(x) || isNaN(y)) return;

    let result;

    switch (this.selected) {
      case "x is what % of y":
        result = (x / y) * 100;
        break;

      case "y is what % of x":
        result = (y / x) * 100;
        break;

      case "x is how much % more or less than y":
        result = ((x - y) / y) * 100;
        break;

      case "y is how much % more or less than x":
        result = ((y - x) / x) * 100;
        break;
    }

    this.resultBox.innerHTML = `Result: <strong>${result.toFixed(2)}%</strong>`;
  }
}

let app = document.getElementById("app");
new PercentageCalculator(app);
