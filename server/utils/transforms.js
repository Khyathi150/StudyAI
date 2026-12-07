const transformTask = ({
    id,
    title,
    subject,
    status,
    priority,
    dueDate
} = {}) => {
    try {
        return {
            id: id ?? null,
            title: title ?? "Untitled",
            subject: subject?.trim?.() || "General",
            status: status ?? "pending",
            priority: priority ?? "medium",
            dueDate: dueDate ?? null
        };
    } catch (error) {
        throw new Error(`transformTask: ${error.message}`);
    }
};

const transformTasks = ({ tasks = [] } = {}) => {
    try {
        if (!Array.isArray(tasks)) {
            throw new TypeError("Tasks must be an array");
        }

        return tasks
            .filter(task => task != null)
            .map(task => transformTask(task));
    } catch (error) {
        throw new Error(`transformTasks: ${error.message}`);
    }
};

const transformStats = ({ stats = {} } = {}) => {
    try {
        return {
            totalTasks: stats?.totalTasks ?? 0,
            statusCounts: { ...(stats?.byStatus ?? {}) },
            priorityCounts: { ...(stats?.byPriority ?? {}) },
            completionRate: stats?.averageCompletionRate ?? 0,
            mostActiveSubject: stats?.mostActiveSubject ?? null
        };
    } catch (error) {
        throw new Error(`transformStats: ${error.message}`);
    }
};


module.exports = {
    transformTask,
    transformTasks,
    transformStats
};
