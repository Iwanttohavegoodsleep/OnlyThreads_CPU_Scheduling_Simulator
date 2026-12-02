const MAX_PROCESSES = 10;

function isAllDigits(text) {
    if (text.length == 0) {
        return 0;
    }
    for (let i = 0; i < text.length; i++) {
        let c = text[i];
        if (c < "0" || c > "9") {
            return 0;
        }
    }
    return 1;
}

function isDecimal(text) {
    if (text[0] == "-") {
        text = text.substring(1);
    }
    let dot = text.indexOf(".");
    if (dot <= 0 || dot == text.length - 1) {
        return 0;
    }
    let left = text.substring(0, dot);
    let right = text.substring(dot + 1);
    if (isAllDigits(left) == 1 && isAllDigits(right) == 1) {
        return 1;
    }
    return 0;
}

function checkWholeNumber(raw, label, min) {
    let text = String(raw).trim();

    if (text.length == 0) {
        return { ok: 0, message: label + " is empty. Enter a whole number." };
    }
    if (text[0] == "-" && (isAllDigits(text.substring(1)) == 1 || isDecimal(text) == 1)) {
        return { ok: 0, message: label + " cannot be negative (you entered " + text + ")." };
    }
    if (isDecimal(text) == 1) {
        return { ok: 0, message: label + " must be a whole number, not a decimal (you entered " + text + ")." };
    }
    if (isAllDigits(text) == 0) {
        return { ok: 0, message: label + " must be a number (you entered \"" + text + "\")." };
    }

    let value = parseInt(text, 10);
    if (value < min) {
        return { ok: 0, message: label + " must be at least " + min + " (you entered " + value + ")." };
    }
    return { ok: 1, value: value };
}

function checkProcessCount(raw) {
    let result = checkWholeNumber(raw, "Number of processes", 1);
    if (result.ok == 0) {
        return result;
    }
    if (result.value > MAX_PROCESSES) {
        return { ok: 0, message: "Number of processes must be from 1 to " + MAX_PROCESSES + " (you entered " + result.value + ")." };
    }
    return result;
}

function validateInput(rows, n, needPriority, needQuantum, rawQuantum) {
    let errors = [];
    let e = 0;
    let processes = [];

    for (let i = 0; i < n; i++) {
        let name = "P" + (i + 1);
        let arrival = checkWholeNumber(rows[i].arrival, name + " arrival time", 0);
        let burst = checkWholeNumber(rows[i].burst, name + " burst time", 1);

        let priority = { ok: 1, value: null };
        let priorityText = String(rows[i].priority).trim();
        if (needPriority == 1 || priorityText.length > 0) {
            priority = checkWholeNumber(rows[i].priority, name + " priority", 1);
        }

        if (arrival.ok == 0) {
            errors[e] = { row: i, field: "arrival", message: arrival.message };
            e++;
        }
        if (burst.ok == 0) {
            errors[e] = { row: i, field: "burst", message: burst.message };
            e++;
        }
        if (priority.ok == 0) {
            errors[e] = { row: i, field: "priority", message: priority.message };
            e++;
        }

        processes[i] = { id: i + 1, arrival: arrival.value, burst: burst.value, priority: priority.value };
    }

    let quantum = null;
    if (needQuantum == 1) {
        let q = checkWholeNumber(rawQuantum, "Time quantum", 1);
        if (q.ok == 0) {
            errors[e] = { row: -1, field: "quantum", message: q.message };
            e++;
        } else {
            quantum = q.value;
        }
    }

    let ok = 0;
    if (e == 0) {
        ok = 1;
    }
    return { ok: ok, errors: errors, processes: processes, quantum: quantum };
}
