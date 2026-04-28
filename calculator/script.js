const display = document.querySelector(".display input");
const buttons = document.querySelectorAll(".buttons button");

function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    if (!display.value) {
        return;
    }

    try {
        const expression = display.value.replace(/%/g, "/100");
        const result = Function(`return ${expression}`)();

        if (!Number.isFinite(result)) {
            display.value = "Error";
            return;
        }

        display.value = result;
    } catch {
        display.value = "Error";
    }
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "AC") {
            clearDisplay();
            return;
        }

        if (value === "DEL") {
            deleteLast();
            return;
        }

        if (value === "=") {
            calculateResult();
            return;
        }

        appendValue(value);
    });
});
