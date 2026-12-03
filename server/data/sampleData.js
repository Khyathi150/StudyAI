const student = {
    id: 1, 
    name: "Khyathi", 
    email: "paruchurikhyathisrinidhi@gmail.com", 
    enrolledSubjects: ["JavaScript", "ReactJS", "NodeJS", "ExpressJS", "SQL", "MongoDB", "AI"], 
    createdAt: new Date()
};

const tasks = [
    {
      id: 1,
      title: "JS Basics", 
      subject: "JavaScript",
      status: "completed", 
      priority: "medium",
      dueDate: "1-12-2026"
    }, 
    {
      id: 2,
      title: "React Components", 
      subject: "ReactJS",
      status: "in-progress", 
      priority: "high",
      dueDate: "2-12-2026"
    }, 
    {
      id: 3,
      title: "API Handling", 
      subject: "AI",
      status: "pending", 
      priority: "low",
      dueDate: "3-12-2026"
    }
];

const getTasksByStatus = (tasks, status) => {
    return tasks.filter(task => task.status === status);
};          

const getStudentSummary = (student, tasks) => {
    const pending = getTasksByStatus(tasks, "pending").length;
    const completed = getTasksByStatus(tasks, "completed").length;
    const inProgress = getTasksByStatus(tasks, "in-progress").length;

    return `Student: ${student.name} (${student.email})
    Enrolled in: ${student.enrolledSubjects.join(", ")}
    Total Tasks: ${tasks.length} | Pending: ${pending} | Completed: ${completed} | In-Progress: ${inProgress}`;
}

const getOverdueTasks = (tasks) => {
    const today = new Date();
    return tasks.filter(task => new Date(task.dueDate) < today);
}

console.log(getTasksByStatus(tasks, "pending"));
console.log(getStudentSummary(student, tasks));
console.log("Overdue Tasks:", getOverdueTasks(tasks));