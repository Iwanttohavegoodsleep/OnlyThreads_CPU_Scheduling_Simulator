const ALGORITHMS = [
    { key: "fcfs",      short: "FCFS",         name: "First-Come, First-Served (FCFS)",        run: fcfs,               usesPriority: 0, usesQuantum: 0, bonus: 0,
      about: "Runs processes in the order they arrive. Once a process starts, it runs to the end." },
    { key: "sjf",       short: "SJF",          name: "Shortest Job First (SJF)",               run: sjf,                usesPriority: 0, usesQuantum: 0, bonus: 0,
      about: "Picks the waiting process with the shortest burst time. Once it starts, it runs to the end." },
    { key: "srtf",      short: "SRTF",         name: "Shortest Remaining Time First (SRTF)",   run: srtf,               usesPriority: 0, usesQuantum: 0, bonus: 0,
      about: "Every time unit, the process with the least time left runs. A newcomer with less time left takes the CPU." },
    { key: "priority",  short: "Priority",     name: "Priority (Non-preemptive)",              run: priorityScheduling, usesPriority: 1, usesQuantum: 0, bonus: 0,
      about: "Picks the waiting process with the highest priority (lowest number). Once it starts, it runs to the end." },
    { key: "ppriority", short: "Priority (P)", name: "Priority (Preemptive)",                  run: preemptivePriority, usesPriority: 1, usesQuantum: 0, bonus: 1,
      about: "Every time unit, the highest-priority process runs. A newcomer with a higher priority takes the CPU." },
    { key: "rr",        short: "Round Robin",  name: "Round Robin",                            run: roundRobin,         usesPriority: 0, usesQuantum: 1, bonus: 1,
      about: "Each process runs for at most one time quantum, then goes to the back of the line." },
    { key: "hrrn",      short: "HRRN",         name: "Highest Response Ratio Next (HRRN)",     run: hrrn,               usesPriority: 0, usesQuantum: 0, bonus: 1,
      about: "Picks the process with the highest (waiting + burst) / burst. Processes that wait long move up." },
    { key: "ljf",       short: "LJF",          name: "Longest Job First (LJF)",                run: ljf,                usesPriority: 0, usesQuantum: 0, bonus: 1,
      about: "The opposite of SJF: picks the waiting process with the longest burst time. Once it starts, it runs to the end." },
    { key: "lrtf",      short: "LRTF",         name: "Longest Remaining Time First (LRTF)",    run: lrtf,               usesPriority: 0, usesQuantum: 0, bonus: 1,
      about: "The opposite of SRTF: every time unit, the process with the most time left runs." }
];

function findAlgorithm(key) {
    for (let i = 0; i < ALGORITHMS.length; i++) {
        if (ALGORITHMS[i].key == key) {
            return ALGORITHMS[i];
        }
    }
    return null;
}
