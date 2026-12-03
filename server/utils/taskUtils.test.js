
const test = require("node:test");
const assert = require("node:assert/strict");

const {
    filterTasks,
    sortTasks,
    createTaskIdGenerator,
    taskStats,
    formatTaskForDisplay,
    createTaskLogger
} = require("./taskUtils");

const tasks = [
    {
        id: "task-001",
        title: "Learn JavaScript",
        status: "completed",
        priority: "high",
        dueDate: "2026-12-05"
    },
    {
        id: "task-002",
        title: "Build StudyAI",
        status: "pending",
        priority: "medium",
        dueDate: "2026-12-10"
    },
    {
        id: "task-003",
        title: "Practice Node.js",
        status: "pending",
        priority: "low",
        dueDate: "2026-12-08"
    }
];

test("filter tasks by status", () => {
    const result = filterTasks(tasks, task => task.status === "pending");
    assert.equal(result.length, 2);
});

test("filter tasks by priority", () => {
    const result = filterTasks(tasks, task => task.priority === "high");
    assert.equal(result.length, 1);
});

test("handle invalid filter input", () => {
    assert.deepEqual(filterTasks("invalid"), []);
});

test("sort tasks by priority", () => {
    const result = sortTasks(tasks, "priority", "asc");
    assert.equal(result[0].priority, "high");
    assert.equal(result[2].priority, "low");
});

test("sort tasks by title in descending order", () => {
    const result = sortTasks(tasks, "title", "desc");
    assert.equal(result[0].title, "Practice Node.js");
});

test("sort tasks by due date", () => {
    const result = sortTasks(tasks, "dueDate", "asc");
    assert.equal(result[0].id, "task-001");
});

test("handle invalid sorting key", () => {
    assert.deepEqual(sortTasks(tasks, "invalid"), []);
});

test("generate sequential task IDs", () => {
    const generateId = createTaskIdGenerator();

    assert.equal(generateId(), "task-001");
    assert.equal(generateId(), "task-002");
    assert.equal(generateId(), "task-003");
});

test("each ID generator has its own counter", () => {
    const first = createTaskIdGenerator();
    const second = createTaskIdGenerator();

    assert.equal(first(), "task-001");
    assert.equal(first(), "task-002");
    assert.equal(second(), "task-001");
});

test("count tasks by status and priority", () => {
    const result = taskStats(tasks);

    assert.equal(result.byStatus.completed, 1);
    assert.equal(result.byStatus.pending, 2);
    assert.equal(result.byPriority.high, 1);
    assert.equal(result.byPriority.medium, 1);
    assert.equal(result.byPriority.low, 1);
});

test("handle invalid statistics input", () => {
    assert.deepEqual(taskStats(null), {
        byStatus: {},
        byPriority: {}
    });
});

test("format a task for display", () => {
    const result = formatTaskForDisplay(tasks[0]);

    assert.match(result, /Learn JavaScript/);
    assert.match(result, /high/);
    assert.match(result, /completed/);
});

test("handle invalid task formatting", () => {
    assert.equal(formatTaskForDisplay(null), "Invalid task");
});

test("record task operations", () => {
    const logger = createTaskLogger();

    logger.log("added", tasks[0]);
    logger.log("updated", tasks[1]);
    logger.log("deleted", tasks[2]);

    const history = logger.getHistory();

    assert.equal(history.length, 3);
    assert.equal(history[0].operation, "added");
    assert.equal(history[1].operation, "updated");
    assert.equal(history[2].operation, "deleted");
    assert.ok(history[0].timestamp);
});

test("clear task operation history", () => {
    const logger = createTaskLogger();

    logger.log("added", tasks[0]);
    logger.clearHistory();

    assert.equal(logger.getHistory().length, 0);
});

test("reject invalid logger operations", () => {
    const logger = createTaskLogger();

    assert.equal(logger.log("invalid", tasks[0]), false);
    assert.equal(logger.getHistory().length, 0);
});
