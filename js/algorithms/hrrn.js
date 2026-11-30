function hrrn(proc, n) {
    let time = 0;
    let finished = 0;
    let gantt = [];

    while (finished < n) {
        let chosen = -1;
        let bestRatio = 0;
        for (let i = 0; i < n; i++) {
            if (proc[i].done == 1 || proc[i].arrival > time) {
                continue;
            }
            let waited = time - proc[i].arrival;
            let ratio = (waited + proc[i].burst) / proc[i].burst;

            if (chosen == -1) {
                chosen = i;
                bestRatio = ratio;
            } else if (ratio > bestRatio) {
                chosen = i;
                bestRatio = ratio;
            } else if (ratio == bestRatio && comesFirst(proc[i], proc[chosen]) == 1) {
                chosen = i;
                bestRatio = ratio;
            }
        }

        if (chosen == -1) {
            let next = nextArrivalTime(proc, n, time);
            addGanttBlock(gantt, "Idle", time, next);
            time = next;
            continue;
        }

        proc[chosen].firstStart = time;
        addGanttBlock(gantt, proc[chosen].name, time, time + proc[chosen].burst);
        time = time + proc[chosen].burst;
        proc[chosen].remaining = 0;
        proc[chosen].completion = time;
        proc[chosen].done = 1;
        finished++;
    }
    return gantt;
}
