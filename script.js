// Task 4: DOM Access
const marksInput = document.getElementById("marks");
const btnDoWhile = document.getElementById("btnDoWhile");
const btnFor = document.getElementById("btnFor");
const btnClear = document.getElementById("btnClear");
const output = document.getElementById("output");

// Task 6: Helper Function to get marks as an array
function getMarksArray() {
    let text = marksInput.value;
    // Split by comma and convert each to a Number
    return text.split(",").map(x => Number(x.trim()));
}

// Task 7: Step 1 - Calculate Total & Average using DO-WHILE
function calculateStats() {
    console.clear();
    console.log("=== DO-WHILE: TOTAL & AVERAGE ===");

    let marks = getMarksArray();
    let i = 0;
    let total = 0;

    if (marks.length > 0 && !isNaN(marks[0])) {
        do {
            total += marks[i];
            i++;
        } while (i < marks.length);

        let average = total / marks.length;

        console.log("Total =", total);
        console.log("Average =", average.toFixed(2));

        output.className = "alert alert-info mb-0";
        output.innerHTML = `Total Marks = <b>${total}</b><br>Average Marks = <b>${average.toFixed(2)}</b>`;
    }
}

// Task 8: Step 2 - Count PASS/FAIL using FOR loop
function countPassFail() {
    console.clear();
    console.log("=== FOR LOOP: PASS / FAIL COUNT ===");

    let marks = getMarksArray();
    let pass = 0;
    let fail = 0;

    for (let i = 0; i < marks.length; i++) {
        if (marks[i] >= 50) {
            pass++;
            console.log("Mark " + (i + 1) + " = " + marks[i] + " PASS");
        } else {
            fail++;
            console.log("Mark " + (i + 1) + " = " + marks[i] + " FAIL");
        }
    }

    console.log("Total PASS =", pass);
    console.log("Total FAIL =", fail);

    output.className = "alert alert-success mb-0";
    output.innerHTML = `Total PASS = <b>${pass}</b><br>Total FAIL = <b>${fail}</b>`;
}

// Task 9: Clear Function
function clearOutput() {
    console.clear();
    marksInput.value = "";
    output.className = "alert alert-secondary mb-0";
    output.innerHTML = "Result cleared";
}

// Task 10: Final Wiring
document.addEventListener("DOMContentLoaded", function () {
    btnDoWhile.addEventListener("click", calculateStats);
    btnFor.addEventListener("click", countPassFail);
    btnClear.addEventListener("click", clearOutput);
});