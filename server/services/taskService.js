
const sampleData = require("../data/sampleData");
const { createDatabase } = require("../data/database");
const db = createDatabase(sampleData);
const simulateDelay = (operation) => {
    const delay = Math.floor(Math.random() * 301) + 200;
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                resolve(operation());
            } catch (error) {
                reject(error);
            }
        }, delay);
    });
};

const getTaskById = async (id) => {
    if (!id) {
        throw new Error("A valid task ID is required");
    }

    const task = await simulateDelay(() => db.getTask(id));

    if (!task) {
        throw new Error("Task not found");
    }

    return task;
};

const createTask = async (taskData) => {
    if (!taskData || typeof taskData !== "object" || Array.isArray(taskData)) {
        throw new Error("Invalid task data");
    }
    const { title, subject, priority = "medium" } = taskData;

    if (!title || typeof title !== "string" || !title.trim()) {
        throw new Error("Task title is required");
    }

    if (!["low", "medium", "high"].includes(priority)) {
        throw new Error("Invalid priority");
    }

    return await simulateDelay(() =>
        db.addTask({
            ...taskData,
            title: title.trim(),
            subject: subject || "General",
            priority
        })
    );
};
const getDashboardData = async (studentId) => {
    if (!studentId) {
        throw new Error("Student ID is required");
    }

    const students = Array.isArray(sampleData.students)
        ? sampleData.students
        : sampleData.student
            ? [sampleData.student]
            : [];

    const fetchStudent = () => {
        const student = students.find(
            (item) => item.id === studentId || item.studentId === studentId
        );

        if (!student) {
            throw new Error("Student not found");
        }

        return student;
    };

    const [student, tasks, stats] = await Promise.all([
        simulateDelay(fetchStudent),
        simulateDelay(() => db.getAllTasks()),
        simulateDelay(() => db.getStats())
    ]);

    return { student, tasks, stats };
};
const fetchWithTimeout = async (promise, ms = 5000) => {
    let timer;

    try {
        return await Promise.race([
            promise,
            new Promise((_, reject) => {
                timer = setTimeout(
                    () => reject(new Error("Operation timed out")),
                    ms
                );
            })
        ]);
    } finally {
        clearTimeout(timer);
    }
};
module.exports = {
    getTaskById,
    createTask,
    getDashboardData,
    fetchWithTimeout
};
