function simulator() {
    return {
        algorithms: ALGORITHMS,
        selected: "fcfs",
        count: "3",
        quantum: "",
        processes: [
            { arrival: "", burst: "", priority: "" },
            { arrival: "", burst: "", priority: "" },
            { arrival: "", burst: "", priority: "" }
        ],
        errors: [],
        result: null,
        stale: false,

        algo() {
            return findAlgorithm(this.selected);
        },

        pick(key) {
            this.selected = key;
            if (this.result != null) {
                this.run();
            }
        },

        changeCount() {
            let check = checkProcessCount(this.count);
            if (check.ok == 0) {
                this.errors = [{ row: -1, field: "count", message: check.message }];
                return;
            }
            this.errors = [];
            while (this.processes.length < check.value) {
                this.processes.push({ arrival: "", burst: "", priority: "" });
            }
            while (this.processes.length > check.value) {
                this.processes.pop();
            }
            this.inputChanged();
        },

        inputChanged() {
            if (this.result != null) {
                this.stale = true;
            }
        },

        hasError(row, field) {
            for (let i = 0; i < this.errors.length; i++) {
                if (this.errors[i].row == row && this.errors[i].field == field) {
                    return true;
                }
            }
            return false;
        },

        run() {
            let algo = this.algo();
            let check = validateInput(this.processes, this.processes.length, algo.usesPriority, algo.usesQuantum, this.quantum);
            this.errors = check.errors;
            if (check.ok == 0) {
                return;
            }
            this.result = null;
            this.$nextTick(() => {
                this.result = simulate(algo, check.processes, check.processes.length, check.quantum);
                this.stale = false;
            });
        },

        replay() {
            let saved = this.result;
            this.result = null;
            this.$nextTick(() => {
                this.result = saved;
            });
        },

        reset() {
            this.selected = "fcfs";
            this.count = "3";
            this.quantum = "";
            this.processes = [
                { arrival: "", burst: "", priority: "" },
                { arrival: "", burst: "", priority: "" },
                { arrival: "", burst: "", priority: "" }
            ];
            this.errors = [];
            this.result = null;
            this.stale = false;
        },

        loadExample() {
            this.count = "3";
            this.processes = [
                { arrival: "0", burst: "5", priority: "2" },
                { arrival: "1", burst: "3", priority: "1" },
                { arrival: "2", burst: "1", priority: "3" }
            ];
            if (this.quantum == "") {
                this.quantum = "2";
            }
            this.errors = [];
            this.inputChanged();
        },

        formula(column) {
            let values = [];
            for (let i = 0; i < this.result.rows.length; i++) {
                values.push(this.result.rows[i][column]);
            }
            return "(" + values.join(" + ") + ") / " + values.length;
        }
    };
}
