// ==========================
// DOM references - Calculator
// ==========================
const display = document.getElementById("display");
const prevExpressionEl = document.getElementById("prev-expression");
const buttons = document.querySelectorAll(".btn");
const historyList = document.getElementById("history-list");
const clearHistoryBtn = document.getElementById("clear-history");
const historyPanel = document.getElementById("history-panel");
const historyToggleBtn = document.getElementById("history-btn");
const openCalculatorBtn = document.getElementById("open-calculator-btn");
const calculatorWrapper = document.getElementById("calculator-wrapper");

// ==========================
// DOM references - Editor
// ==========================
const editorArea = document.querySelector(".editor-area");
const editorResults = document.getElementById("editor-results");

const editorHistoryBtn = document.getElementById("editor-history-btn");
const editorHistoryPanel = document.getElementById("editor-history-panel");
const editorHistoryList = document.getElementById("editor-history-list");
const clearEditorHistoryBtn = document.getElementById("clear-editor-history");
const totalBillBtn = document.getElementById("total-bill-btn");
const downloadTxtBtn = document.getElementById("download-txt-btn");

// ==========================
// Theme toggle
// ==========================
const themeToggleBtn = document.getElementById("theme-toggle-btn");

// ==========================
// State
// ==========================
let currentExpression = "";
let lastResult = "";
let history = [];
let editorHistory = [];  // {expr, result}

// ==========================
// Calculator: open / close toggle
// ==========================
openCalculatorBtn.addEventListener("click", () => {
    calculatorWrapper.classList.toggle("hidden");

    if (calculatorWrapper.classList.contains("hidden")) {
        openCalculatorBtn.textContent = "Open Web Calculator";
    } else {
        openCalculatorBtn.textContent = "Close Web Calculator";
    }
});

// ==========================
// Calculator: history panel toggle
// ==========================
historyToggleBtn.addEventListener("click", () => {
    historyPanel.classList.toggle("hidden");
});

// ==========================
// Calculator buttons click handling
// ==========================
buttons.forEach((btn) => {
    const value = btn.getAttribute("data-value");
    const action = btn.getAttribute("data-action");

    btn.addEventListener("click", () => {
        if (value !== null) {
            handleValue(value);
        } else if (action !== null) {
            handleAction(action);
        }
    });
});

// Handle numbers, dot, operators
function handleValue(val) {
    if (val === ".") {
        const parts = currentExpression.split(/[\+\-\*\/]/);
        const lastPart = parts[parts.length - 1];
        if (lastPart.includes(".")) return;
    }

    if (["+","*","/"].includes(val) && currentExpression === "") {
        return;
    }

    const lastChar = currentExpression.slice(-1);
    if (["+","-","*","/"].includes(lastChar) && ["+","-","*","/"].includes(val)) {
        currentExpression = currentExpression.slice(0, -1) + val;
        updateDisplay();
        return;
    }

    currentExpression += val;
    updateDisplay();
}

// Handle clear, backspace, percent, equal
function handleAction(action) {
    switch (action) {
        case "clear":
            currentExpression = "";
            lastResult = "";
            prevExpressionEl.textContent = "";
            updateDisplay();
            break;

        case "backspace":
            currentExpression = currentExpression.slice(0, -1);
            updateDisplay();
            break;

        case "percent":
            try {
                if (!currentExpression) return;
                const result = eval(currentExpression) / 100;
                addToHistory(currentExpression + " %", result);
                lastResult = result.toString();
                prevExpressionEl.textContent = currentExpression + " %";
                currentExpression = lastResult;
                updateDisplay();
            } catch (e) {
                showError();
            }
            break;

        case "equal":
            calculateResult();
            break;
    }
}

function calculateResult() {
    try {
        if (!currentExpression.trim()) return;
        const result = eval(currentExpression);
        addToHistory(currentExpression, result);
        lastResult = result.toString();
        prevExpressionEl.textContent = currentExpression + " =";
        currentExpression = lastResult;
        updateDisplay();
    } catch (e) {
        showError();
    }
}

function updateDisplay() {
    display.value = currentExpression || "0";
}

function showError() {
    display.value = "Error";
    currentExpression = "";
    setTimeout(() => {
        display.value = "0";
    }, 800);
}

// ==========================
// Calculator history helpers
// ==========================
function addToHistory(expression, result) {
    const item = { expression, result };
    history.unshift(item);
    if (history.length > 20) {
        history.pop();
    }
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.innerHTML =
            `<div class="history-item history-empty">No calculations yet</div>`;
        return;
    }

    history.forEach((h) => {
        const div = document.createElement("div");
        div.className = "history-item";
        div.innerHTML = `
            <div class="history-item-expression">${h.expression}</div>
            <div class="history-item-result">= ${h.result}</div>
        `;
        div.addEventListener("click", () => {
            currentExpression = h.result.toString();
            prevExpressionEl.textContent = h.expression + " =";
            updateDisplay();
        });
        historyList.appendChild(div);
    });
}

clearHistoryBtn.addEventListener("click", () => {
    history = [];
    renderHistory();
});

// ==========================
// Editor: detect expressions and show ONLY latest one
// ==========================
editorArea.addEventListener("input", () => {
    updateEditorExpressions();
});

function updateEditorExpressions() {
    const text = editorArea.value || "";
    const lines = text.split(/\r?\n/);

    editorResults.innerHTML = "";

    // Expressions like 10*2, 3+5 etc.
    const calcRegex = /[0-9.()]+(?:\s*[\+\-\*\/]\s*[0-9.()]+)+/g;

    let lastExpr = null;

    lines.forEach((line) => {
        let match;
        while ((match = calcRegex.exec(line)) !== null) {
            lastExpr = match[0].trim();
        }
    });

    if (!lastExpr) {
        editorResults.innerHTML = `
            <div class="editor-result-empty">
                No numeric expressions detected (use 0-9, + - * / . ( ) in a line).
            </div>
        `;
        return;
    }

    const row = document.createElement("div");
    row.className = "editor-result-row";

    const left = document.createElement("div");
    left.className = "editor-result-left";

    const exprSpan = document.createElement("span");
    exprSpan.className = "editor-result-expr";
    exprSpan.textContent = lastExpr;

    const valueSpan = document.createElement("span");
    valueSpan.className = "editor-result-value";
    valueSpan.textContent = "";

    left.appendChild(exprSpan);
    left.appendChild(valueSpan);
    row.appendChild(left);

    const evalBtn = document.createElement("button");
    evalBtn.className = "editor-eval-btn";
    evalBtn.textContent = "Evaluate";

    evalBtn.addEventListener("click", () => {
        document
            .querySelectorAll(".editor-result-value")
            .forEach(v => v.textContent = "");

        let result;
        try {
            result = eval(lastExpr);
            if (typeof result === "number" && !Number.isNaN(result)) {
                valueSpan.textContent = `= ${result}`;
            } else {
                valueSpan.textContent = "= Error";
                return;
            }
        } catch (e) {
            valueSpan.textContent = "= Error";
            return;
        }

        const fullText = editorArea.value;
        const idx = fullText.lastIndexOf(lastExpr);
        if (idx !== -1) {
            const before = fullText.slice(0, idx);
            const after = fullText.slice(idx + lastExpr.length);
            editorArea.value = before + result + after;
        }

        editorHistory.unshift({ expr: lastExpr, result });
        if (editorHistory.length > 50) editorHistory.pop();
        renderEditorHistory();

        updateEditorExpressions();
    });

    row.appendChild(evalBtn);
    editorResults.appendChild(row);
}

// ==========================
// Editor History handling
// ==========================
editorHistoryBtn.addEventListener("click", () => {
    editorHistoryPanel.classList.toggle("hidden");
});

clearEditorHistoryBtn.addEventListener("click", () => {
    editorHistory = [];
    renderEditorHistory();
});

function renderEditorHistory() {
    editorHistoryList.innerHTML = "";

    if (editorHistory.length === 0) {
        editorHistoryList.innerHTML = `
            <div class="editor-history-empty">
                No editor calculations yet.
            </div>
        `;
        return;
    }

    editorHistory.forEach(item => {
        const row = document.createElement("div");
        row.className = "editor-history-item";

        row.innerHTML = `
            <span class="editor-history-expr">${item.expr}</span>
            <span class="editor-history-result">= ${item.result}</span>
        `;

        editorHistoryList.appendChild(row);
    });
}

// ==========================
// Total Bill button logic (auto-evaluate + sum)
// ==========================
totalBillBtn.addEventListener("click", () => {
    let text = editorArea.value || "";

    // 1️⃣ Auto-evaluate all simple expressions like 10*300, 3+5, (10-2)*5 etc.
    const calcExprGlobal = /[0-9.()]+\s*[\+\-\*\/]\s*[0-9.()]+/g;
    let hadExpression = false;
    let evalError = false;

    text = text.replace(calcExprGlobal, (expr) => {
        hadExpression = true;
        let result;

        try {
            result = eval(expr);
            if (typeof result !== "number" || Number.isNaN(result)) {
                evalError = true;
                return expr; // keep original if error
            }
        } catch (e) {
            evalError = true;
            return expr;     // keep original if error
        }

        // store each evaluated item in editor history
        editorHistory.unshift({ expr: expr.trim(), result });
        if (editorHistory.length > 50) editorHistory.pop();

        return result; // replace expression with result in the text
    });

    if (evalError) {
        editorResults.innerHTML = `
            <div class="editor-result-empty">
                Some item expressions could not be evaluated. Please check them.
            </div>
        `;
        return;
    }

    // If we evaluated anything, update textarea & history panel
    if (hadExpression) {
        editorArea.value = text;
        renderEditorHistory();
    }

    // 2️⃣ Now safely sum all plain numbers in the editor
    const numRegex = /(?<![A-Za-z0-9])(-?\d+(\.\d+)?)/g;
    let match;
    let sum = 0;
    let hasNumber = false;

    while ((match = numRegex.exec(text)) !== null) {
        sum += parseFloat(match[1]);
        hasNumber = true;
    }

    if (!hasNumber) {
        editorResults.innerHTML = `
            <div class="editor-result-empty">
                No numbers found to total.
            </div>
        `;
        return;
    }

    const lines = text.split(/\r?\n/);
    let replaced = false;

    // 3️⃣ Update existing "total" line if present, else append
    for (let i = lines.length - 1; i >= 0; i--) {
        if (lines[i].trim().toLowerCase().startsWith("total")) {
            lines[i] = `total: ${sum}`;
            replaced = true;
            break;
        }
    }

    let newText;
    if (replaced) {
        newText = lines.join("\n");
    } else {
        newText = text + (text.endsWith("\n") ? "" : "\n") + `total: ${sum}`;
    }

    editorArea.value = newText;

    // store TOTAL in editor history
    editorHistory.unshift({ expr: "TOTAL", result: sum });
    if (editorHistory.length > 50) editorHistory.pop();
    renderEditorHistory();

    // 4️⃣ Refresh expression detection
    updateEditorExpressions();
});

// ==========================
// Download editor content as .txt
// ==========================
downloadTxtBtn.addEventListener("click", () => {
    const content = editorArea.value || "";

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;

    const today = new Date().toISOString().slice(0, 10);
    a.download = `editor-notes-${today}.txt`;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// ==========================
// Theme toggle handler
// ==========================
themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeToggleBtn.textContent = "Switch to Dark Theme";
    } else {
        themeToggleBtn.textContent = "Switch to Light Theme";
    }
});

// ==========================
// Initial setup
// ==========================
updateDisplay();
renderHistory();
updateEditorExpressions();
renderEditorHistory();