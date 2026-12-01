function round2(value) {
    return (Math.round(value * 100 + 0.000001) / 100).toFixed(2);
}

function computeResults(proc, n) {
    let rows = [];
    let sumTAT = 0;
    let sumWT = 0;
    let sumRT = 0;

    for (let i = 0; i < n; i++) {
        let tat = proc[i].completion - proc[i].arrival;
        let wt = tat - proc[i].burst;
        let rt = proc[i].firstStart - proc[i].arrival;

        rows[i] = {
            name: proc[i].name,
            arrival: proc[i].arrival,
            burst: proc[i].burst,
            priority: proc[i].priority,
            completion: proc[i].completion,
            turnaround: tat,
            waiting: wt,
            response: rt
        };

        sumTAT = sumTAT + tat;
        sumWT = sumWT + wt;
        sumRT = sumRT + rt;
    }

    return {
        rows: rows,
        sumTAT: sumTAT,
        sumWT: sumWT,
        sumRT: sumRT,
        avgTAT: round2(sumTAT / n),
        avgWT: round2(sumWT / n),
        avgRT: round2(sumRT / n)
    };
}

function simulate(algo, input, n, quantum) {
    let proc = copyProcesses(input, n);
    let gantt = algo.run(proc, n, quantum);
    let results = computeResults(proc, n);
    results.gantt = gantt;
    results.algo = algo;
    results.quantum = quantum;
    results.n = n;
    return results;
}
