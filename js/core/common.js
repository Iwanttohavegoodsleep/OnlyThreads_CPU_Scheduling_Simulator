function copyProcesses(input, n) {
    let proc = [];
    for (let i = 0; i < n; i++) {
        proc[i] = {
            id: input[i].id,
            name: "P" + input[i].id,
            arrival: input[i].arrival,
            burst: input[i].burst,
            priority: input[i].priority,
            remaining: input[i].burst,
            completion: 0,
            firstStart: -1,
            done: 0
        };
    }
    return proc;
}

function comesFirst(a, b) {
    if (a.arrival < b.arrival) {
        return 1;
    }
    if (a.arrival == b.arrival && a.id < b.id) {
        return 1;
    }
    return 0;
}

function nextArrivalTime(proc, n, time) {
    let next = -1;
    for (let i = 0; i < n; i++) {
        if (proc[i].done == 0 && proc[i].arrival > time) {
            if (next == -1 || proc[i].arrival < next) {
                next = proc[i].arrival;
            }
        }
    }
    return next;
}

function addGanttBlock(gantt, label, start, end) {
    let g = gantt.length;
    if (g > 0 && gantt[g - 1].label == label && gantt[g - 1].end == start) {
        gantt[g - 1].end = end;
    } else {
        gantt[g] = { label: label, start: start, end: end };
    }
}
