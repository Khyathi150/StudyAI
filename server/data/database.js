
const createDatabase = ({ tasks: initialTasks = [] } = {}) => {
    if (!Array.isArray(initialTasks)) {
        throw new TypeError("Initial tasks must be an array");
    }

    const frozenTasks = Object.freeze(
        initialTasks.map(task => Object.freeze({ ...task }))
    );

    let tasks = frozenTasks.map(task => ({ ...task }));
    let counter = tasks.reduce((max, { id = "" }) => {
        const number = Number(String(id).match(/\d+$/)?.[0] || 0);
        return Math.max(max, number);
    }, 0);
    const addTask = ({
        id,
        title,
        subject,
        status = "pending",
        priority = "medium",
        dueDate = null
    } = {}) => {
        try {
            if (!title || typeof title !== "string") {
                throw new Error("Task title is required");
            }
            const newId = id || `task-${String(++counter).padStart(3, "0")}`;

            if (tasks.some(task => task.id === newId)) {
                throw new Error("Task ID already exists");
            }

            if (id) {
                const number = Number(String(id).match(/\d+$/)?.[0] || 0);
                counter = Math.max(counter, number);
            }

            const newTask = {
                id: newId,
                title,
                subject: subject || "General",
                status,
                priority,
                dueDate
            };

            tasks = [...tasks, newTask];

            return { ...newTask };
        } catch (error) {
            throw new Error(`addTask: ${error.message}`);
        }
    };

    const getTask = (id) => {
        try {
            const task = tasks.find(task => task.id === id);

            return task ? { ...task } : null;
        } catch (error) {
            throw new Error(`getTask: ${error.message}`);
        }
    };


    const updateTask = (id, updates = {}) => {
        try {
            if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
                throw new TypeError("Updates must be an object");
            }

            const exists = tasks.some(task => task.id === id);

            if (!exists) {
                throw new Error("Task not found");
            }
            tasks = tasks.map(task =>
                task.id === id
                    ? { ...task, ...updates, id: task.id }
                    : task
            );

            return getTask(id);
        } catch (error) {
            throw new Error(`updateTask: ${error.message}`);
        }
    };


    const deleteTask = (id) => {
        try {
            const task = tasks.find(task => task.id === id);

            if (!task) {
                return null;
            }

            tasks = tasks.filter(task => task.id !== id);

            return { ...task };
        } catch (error) {
            throw new Error(`deleteTask: ${error.message}`);
        }
    };


    const getAllTasks = ({
        status,
        priority,
        subject,
        sortBy,
        order = "asc",
        limit
    } = {}) => {
        try {
            if (limit !== undefined && (!Number.isInteger(limit) || limit < 0)) {
                throw new Error("Limit must be a non-negative integer");
            }
            let result = tasks
                .filter(task =>
                    (!status || task.status === status) &&
                    (!priority || task.priority === priority) &&
                    (!subject || task.subject === subject)
                );

            if (sortBy) {
                const validKeys = ["priority", "dueDate", "title"];

                if (!validKeys.includes(sortBy)) {
                    throw new Error("Invalid sorting key");
                }

                if (!["asc", "desc"].includes(order)) {
                    throw new Error("Order must be asc or desc");
                }

                result = result.sort((a, b) => {
                    let first = a[sortBy];
                    let second = b[sortBy];

                    if (sortBy === "priority") {
                        const rank = { low: 1, medium: 2, high: 3 };

                        first = rank[String(first).toLowerCase()];
                        second = rank[String(second).toLowerCase()];

                        if (first === undefined || second === undefined) {
                            throw new Error("Invalid priority value");
                        }
                    } else if (sortBy === "dueDate") {
                        first = first ? new Date(first).getTime() : 0;
                        second = second ? new Date(second).getTime() : 0;

                        if (Number.isNaN(first) || Number.isNaN(second)) {
                            throw new Error("Invalid dueDate value");
                        }
                    } else {
                        first = String(first ?? "").toLowerCase();
                        second = String(second ?? "").toLowerCase();
                    }
                    if (first < second) return order === "asc" ? -1 : 1;
                    if (first > second) return order === "asc" ? 1 : -1;

                    return 0;
                });
            }

            return result
                .slice(0, limit === undefined ? result.length : limit)
                .map(task => ({ ...task }));
        } catch (error) {
            throw new Error(`getAllTasks: ${error.message}`);
        }
    };
    const getStats = () => {
        try {
            const stats = tasks.reduce((result, task) => {
                const status = task.status || "unknown";
                const priority = task.priority || "unknown";
                const subject = task.subject || "unknown";

                result.byStatus[status] = (result.byStatus[status] || 0) + 1;
                result.byPriority[priority] = (result.byPriority[priority] || 0) + 1;
                result.bySubject[subject] = (result.bySubject[subject] || 0) + 1;

                if (status === "completed") {
                    result.completed++;
                }

                return result;
            }, {
                completed: 0,
                byStatus: {},
                byPriority: {},
                bySubject: {}
            });

            const mostActiveSubject = Object.entries(stats.bySubject)
                .sort((a, b) => b[1] - a[1])[0]?.[0] || null;

            return {
                totalTasks: tasks.length,
                byStatus: stats.byStatus,
                byPriority: stats.byPriority,
                averageCompletionRate: tasks.length
                    ? Number(((stats.completed / tasks.length) * 100).toFixed(2))
                    : 0,
                mostActiveSubject
            };
        } catch (error) {
            throw new Error(`getStats: ${error.message}`);
        }
    };
    return {
        addTask,
        getTask,
        updateTask,
        deleteTask,
        getAllTasks,
        getStats
    };
};

module.exports = { createDatabase };
