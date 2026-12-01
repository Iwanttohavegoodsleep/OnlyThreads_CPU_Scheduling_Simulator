function exportCSV(results) {
    let lines = [];
    let k = 0;

    let title = "Algorithm," + results.algo.name.replace(",", "");
    if (results.algo.usesQuantum == 1) {
        title += " (quantum " + results.quantum + ")";
    }
    lines[k] = title; k++;
    lines[k] = ""; k++;

    lines[k] = "Process,Arrival,Burst,Priority,Completion,Turnaround,Waiting,Response"; k++;
    for (let i = 0; i < results.n; i++) {
        let r = results.rows[i];
        let priority = "";
        if (r.priority != null) {
            priority = r.priority;
        }
        lines[k] = r.name + "," + r.arrival + "," + r.burst + "," + priority + "," +
                   r.completion + "," + r.turnaround + "," + r.waiting + "," + r.response;
        k++;
    }
    lines[k] = "Average,,,,," + results.avgTAT + "," + results.avgWT + "," + results.avgRT; k++;
    lines[k] = ""; k++;

    lines[k] = "Gantt block,Start,End"; k++;
    for (let i = 0; i < results.gantt.length; i++) {
        let b = results.gantt[i];
        lines[k] = b.label + "," + b.start + "," + b.end;
        k++;
    }

    let blob = new Blob([lines.join("\n")], { type: "text/csv" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "OnlyThreads_" + results.algo.key + "_results.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
