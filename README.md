# OnlyThreads — CPU Scheduling Simulator

Operating Systems final project. Enter 1 to 10 processes, pick a scheduling algorithm, and see the Gantt chart, the results table and the averages.

## How to run

No installation needed. Download or clone this repository and open `index.html` in any web browser. It also works offline.

Live version: [add GitHub Pages link here]

## How to use

1. Click an algorithm button. Round Robin also needs a **time quantum**.
2. Type the **number of processes** (1 to 10), then fill in **arrival**, **burst** and **priority** (priority is only needed for the priority algorithms).
3. Press **Run** (or Enter). The Gantt chart, results table and averages appear on the right.
4. **Replay** plays the Gantt chart animation again. **Export CSV** downloads the results. **Reset** clears everything.

## Algorithms

| Algorithm | Type | File |
|---|---|---|
| FCFS | Non-preemptive | `js/algorithms/fcfs.js` |
| SJF | Non-preemptive | `js/algorithms/sjf.js` |
| SRTF | Preemptive | `js/algorithms/srtf.js` |
| Priority | Non-preemptive | `js/algorithms/priority.js` |
| Priority (bonus) | Preemptive | `js/algorithms/preemptivePriority.js` |
| Round Robin (bonus) | Preemptive | `js/algorithms/roundRobin.js` |
| HRRN (bonus) | Non-preemptive | `js/algorithms/hrrn.js` |
| LJF (bonus) | Non-preemptive | `js/algorithms/ljf.js` |
| LRTF (bonus) | Preemptive | `js/algorithms/lrtf.js` |

Rules used (from the project instructions):

- Time starts at 0 and moves in whole units.
- Lower priority number = higher priority.
- Ties go to the earlier arrival time, then the lower process number.
- In preemptive algorithms, a tie with the running process lets the running process continue.
- If no process has arrived, the CPU is idle and an **Idle** block is shown.
- Round Robin: a process arriving when a quantum ends joins the queue before the preempted process.
- TAT = Completion − Arrival, WT = TAT − Burst, RT = First run − Arrival. Averages are rounded to 2 decimals.

## Project structure

```
index.html                 the page (uses Alpine.js attributes like x-for, x-model, @click)
css/style.css              the design
js/app.js                  what the buttons and inputs do
js/algorithms/*.js         one file per scheduling algorithm
js/core/common.js          shared helpers (process copy, tie-break, idle, Gantt blocks)
js/core/algorithmList.js   list of algorithm buttons
js/core/validation.js      input checking and error messages
js/core/metrics.js         TAT / WT / RT and averages
js/core/export.js          CSV export
lib/alpine.min.js          Alpine.js library
tests/run-tests.js         test cases
```

## Running the tests

Requires [Node.js](https://nodejs.org): `node tests/run-tests.js`

## Credits

- [Alpine.js](https://alpinejs.dev) 3.14.9 (MIT license), included in `lib/` so the page works offline.
- Scheduling rules and formulas: course project instructions.
