function roundRobin(proc, n, quantum) {
    let time = 0;
    let finished = 0;
    let gantt = [];
    let g = 0;

    let queue = [];
    let head = 0;
    let tail = 0;
    let inQueue = [];
    for (let i = 0; i < n; i++) {
        inQueue[i] = 0;
    }

    function addArrivals() {
        while (1) {
            let pick = -1;
            for (let i = 0; i < n; i++) {
                if (inQueue[i] == 0 && proc[i].arrival <= time) {
                    if (pick == -1 || comesFirst(proc[i], proc[pick]) == 1) {
                        pick = i;
                    }
                }
            }
            if (pick == -1) {
                break;
            }
            queue[tail] = pick;
            tail++;
            inQueue[pick] = 1;
        }
    }

    addArrivals();

    while (finished < n) {
        if (head == tail) {
            let next = nextArrivalTime(proc, n, time);
            addGanttBlock(gantt, "Idle", time, next);
            g = gantt.length;
            time = next;
            addArrivals();
            continue;
        }

        let current = queue[head];
        head++;

        let slice = quantum;
        if (proc[current].remaining < quantum) {
            slice = proc[current].remaining;
        }
        if (proc[current].firstStart == -1) {
            proc[current].firstStart = time;
        }
        gantt[g] = { label: proc[current].name, start: time, end: time + slice };
        g++;
        time = time + slice;
        proc[current].remaining = proc[current].remaining - slice;

        addArrivals();

        if (proc[current].remaining > 0) {
            queue[tail] = current;
            tail++;
        } else {
            proc[current].completion = time;
            proc[current].done = 1;
            finished++;
        }
    }
    return gantt;
}
