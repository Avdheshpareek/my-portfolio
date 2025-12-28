const btn = document.getElementById("btn");
const resetBtn = document.getElementById("resetBtn");

btn.addEventListener("click", () => {
    const num1 = parseFloat(document.getElementById("input1").value);
    const num2 = parseFloat(document.getElementById("input2").value);
    const operation = document.getElementById("operation").value;
    const resultEl = document.getElementById("result");

    let result;

    switch (operation) {
        case "add":
            result = num1 + num2;
            break;
        case "subtract":
            result = num1 - num2;
            break;
        case "multiply":
            result = num1 * num2;
            break;
        case "divide":
            result = num2 !== 0 ? num1 / num2 : "❌ Cannot divide by zero";
            break;
        case "modulus":
            result = num1 % num2;
            break;
        default:
            result = "Invalid Operation";
    }

    resultEl.textContent = `✅ Result: ${result}`;
});

/* RESET BUTTON */
resetBtn.addEventListener("click", () => {
    document.getElementById("input1").value = "";
    document.getElementById("input2").value = "";
    document.getElementById("operation").value = "add";
    document.getElementById("result").textContent = "Result will appear here";
});
