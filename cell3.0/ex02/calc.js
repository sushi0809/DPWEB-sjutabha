const form = document.getElementById("calc-form");

// แจ้งเตือนทุกๆ 30 วินาที (30,000 มิลลิวินาที)
setInterval(() => {
    alert("Please, use me...");
}, 30000);

// ตรวจสอบว่าเป็นจำนวนเต็มบวก (>= 0) เท่านั้น
function isPositiveInteger(value) {
    return /^\d+$/.test(value.trim());
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const leftRaw = document.getElementById("left-input").value;
    const rightRaw = document.getElementById("right-input").value;
    const operator = document.getElementById("operator").value;

    // ตรวจสอบความถูกต้องของตัวเลขทั้งสองฝั่ง
    if (!isPositiveInteger(leftRaw) || !isPositiveInteger(rightRaw)) {
        alert("Error :(");
        return;
    }

    const left = parseInt(leftRaw.trim(), 10);
    const right = parseInt(rightRaw.trim(), 10);

    // กรณีหารหรือหารเอาเศษด้วย 0
    if ((operator === "/" || operator === "%") && right === 0) {
        console.log("It's over 9000!");
        alert("It's over 9000!");
        return;
    }

    let result;
    switch (operator) {
        case "+":
            result = left + right;
            break;
        case "-":
            result = left - right;
            break;
        case "*":
            result = left * right;
            break;
        case "/":
            result = left / right;
            break;
        case "%":
            result = left % right;
            break;
    }

    console.log(result);
    alert(result);
});
