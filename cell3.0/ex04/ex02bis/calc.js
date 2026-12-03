$(document).ready(function () {
    setInterval(function () {
        alert("Please, use me...");
    }, 30000);

    function isPositiveInteger(value) {
        return /^\d+$/.test($.trim(value));
    }

    $("#calc-form").on("submit", function (event) {
        event.preventDefault();

        const leftRaw = $("#left-input").val();
        const rightRaw = $("#right-input").val();
        const operator = $("#operator").val();

        if (!isPositiveInteger(leftRaw) || !isPositiveInteger(rightRaw)) {
            alert("Error :(");
            return;
        }

        const left = parseInt($.trim(leftRaw), 10);
        const right = parseInt($.trim(rightRaw), 10);

        if ((operator === "/" || operator === "%") && right === 0) {
            console.log("It's over 9000!");
            alert("It's over 9000!");
            return;
        }

        let result;
        switch (operator) {
            case "+": result = left + right; break;
            case "-": result = left - right; break;
            case "*": result = left * right; break;
            case "/": result = left / right; break;
            case "%": result = left % right; break;
        }

        console.log(result);
        alert(result);
    });
});
