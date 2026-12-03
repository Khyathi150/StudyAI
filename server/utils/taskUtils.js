
const filterTasks = (tasks, criteria = () => true) => {
    try {
        if (!Array.isArray(tasks) || typeof criteria !== "function") {
            throw new Error("Invalid input");
        }

        return tasks.filter(criteria);
    } catch (error) {
        console.error(error.message);
        return [];
    }
};


const sortTasks = (tasks, key = "priority", order = "asc") => {
    try {
        if (!Array.isArray(tasks)) throw new Error("Tasks must be an array");

        if (!["priority", "dueDate", "title"].includes(key)) {
            throw new Error("Invalid sorting key");
        }

        if (!["asc", "desc"].includes(order)) {
            throw new Error("Invalid sorting order");
        }

        const priority = { high: 1, medium: 2, low: 3 };

        return [...tasks].sort((a, b) => {
            let first = a[key];
            let second = b[key];

            if (key === "priority") {
                first = priority[first?.toLowerCase()] ?? 4;
                second = priority[second?.toLowerCase()] ?? 4;
            } else if (key === "title") {
                first = String(first ?? "").toLowerCase();
                second = String(second ?? "").toLowerCase();
            } else {
                first = new Date(first).getTime();
                second = new Date(second).getTime();

                if (Number.isNaN(first) || Number.isNaN(second)) {
                    throw new Error("Invalid due date");
                }
            }

            if (first < second) return order === "asc" ? -1 : 1;
            if (first > second) return order === "asc" ? 1 : -1;

            return 0;
        });
    } catch (error) {
        console.error(error.message);
        return [];
    }
};


// The counter stays private inside this function
const createTaskIdGenerator = () => {
    let count = 0;

    return () => {
        count++;
        return `task-${String(count).padStart(3, "0")}`;
    };
};


const taskStats = (tasks) => {
    try {
        if (!Array.isArray(tasks)) throw new Error("Tasks must be an array");

        const stats = {
            byStatus: {},
            byPriority: {}
        };

        tasks.forEach(task => {
            if (!task || typeof task !== "object" || Array.isArray(task)) {
                throw new Error("Invalid task");
            }

            const status = task.status || "unknown";
            const priority = task.priority || "unknown";

            stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;
            stats.byPriority[priority] = (stats.byPriority[priority] || 0) + 1;
        });

        return stats;
    } catch (error) {
        console.error(error.message);
        return { byStatus: {}, byPriority: {} };
    }
};


const formatTaskForDisplay = (task) => {
    try {
        if (!task || typeof task !== "object" || Array.isArray(task)) {
            throw new Error("Invalid task");
        }

        const {
            id = "N/A",
            title = "Untitled",
            status = "Unknown",
            priority = "Unknown",
            dueDate = "Not set"
        } = task;

        return `${title} | ID: ${id} | ${status} | ${priority} | Due: ${dueDate}`;
    } catch (error) {
        console.error(error.message);
        return "Invalid task";
    }
};


const createTaskLogger = () => {
    let history = [];

    return {
        log: (operation, task) => {
            try {
                if (!["added", "updated", "deleted"].includes(operation)) {
                    throw new Error("Invalid operation");
                }

                history.push({
                    operation,
                    task,
                    timestamp: new Date().toISOString()
                });

                return true;
            } catch (error) {
                console.error(error.message);
                return false;
            }
        },

        getHistory: () => [...history],

        clearHistory: () => {
            history = [];
        }
    };
};


module.exports = {
    filterTasks,
    sortTasks,
    createTaskIdGenerator,
    taskStats,
    formatTaskForDisplay,
    createTaskLogger
};
