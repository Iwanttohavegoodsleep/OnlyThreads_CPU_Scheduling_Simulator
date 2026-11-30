function ljf(proc, n) {
    let time = 0;
    let finished = 0;
    let gantt = [];

    while (finished < n) {
        let chosen = -1;
        for (let i = 0; i < n; i++) {
            if (proc[i].done == 1 || proc[i].arrival > time) {
                continue;
            }
            if (chosen == -1) {
                chosen = i;
            } else if (proc[i].burst > proc[chosen].burst) {
                chosen = i;
            }
        }
    }
    return gantt;
}
