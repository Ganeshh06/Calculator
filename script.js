const display = document.getElementById("display");
const buttons= document.querySelectorAll("button");
buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value =button.innerText;
        if(value === "C"){
            display.value = "";
        }
        else if (value === "D") {
            display.value = display.value.slice(0, -1);
        }
        else if (value === "=") {
            try {
                let expression = display.value
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/");

                if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
                    throw new Error("Invalid input");
                }
                 display.value = Function(
                    '"use strict"; return (' + expression + ')'
                )();

                if (!Number.isFinite(Number(display.value))) {
                    throw new Error("Invalid calculation");
                }

            } catch {
                display.value = "Error";
            }
        }

        else {
            if (display.value === "Error") {
                display.value = "";
            }

            display.value += value;
        }
    });
});
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("change", function () {

    if (this.checked) {
        document.body.classList.add("light-mode");
    } else {
        document.body.classList.remove("light-mode");
    }

});