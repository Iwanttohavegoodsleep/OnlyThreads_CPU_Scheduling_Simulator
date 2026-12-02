function preemptivePriority(proc, n) {
    let time = 0;
    let finished = 0;
    let running = -1;
    let gantt = [];

    while (finished < n) {
        let chosen = -1;
        for (let i = 0; i < n; i++) {
            if (proc[i].done == 1 || proc[i].arrival > time) {
                continue;
            }
            if (chosen == -1) {
                chosen = i;
            } else if (proc[i].priority < proc[chosen].priority) {
                chosen = i;
            } else if (proc[i].priority == proc[chosen].priority && comesFirst(proc[i], proc[chosen]) == 1) {
                chosen = i;
            }
        }

        if (chosen == -1) {
            let next = nextArrivalTime(proc, n, time);
            addGanttBlock(gantt, "Idle", time, next);
            time = next;
            running = -1;
            continue;
        }

        if (running != -1 && proc[running].priority == proc[chosen].priority) {
            chosen = running;
        }

        if (proc[chosen].firstStart == -1) {
            proc[chosen].firstStart = time;
        }
        addGanttBlock(gantt, proc[chosen].name, time, time + 1);
        proc[chosen].remaining--;
        time++;

        if (proc[chosen].remaining == 0) {
            proc[chosen].completion = time;
            proc[chosen].done = 1;
            finished++;
            running = -1;
        } else {
            running = chosen;
        }
    }
    return gantt;
}
