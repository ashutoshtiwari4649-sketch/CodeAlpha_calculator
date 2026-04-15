

// Display functions
function append(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";

}
function deleteLast() {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}
function calculate() {
    try {
        document.getElementById("display").value = eval(document.getElementById("display").value);
    } catch {
        alert("Invalid Expression");
    }
}

// Theme 
function toggleTheme() {
    document.body.classList.toggle("light");
}

// Keyboard Support
document.addEventListener("keydown", function (event) {
    let key = event.key;

    if (!isNaN(key) || "+-*/.".includes(key)) {
        append(key);
    } else if (key === "Enter") {
        calculate();
    } else if (key === "Backspace") {
        let display = document.getElementById("display");
        display.value = display.value.slice(0, -1);
    } else if (key === "Escape") {
        clearDisplay();
    }
});