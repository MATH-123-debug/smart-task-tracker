const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const addTaskButton = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

const tasks = [];

function renderTasks() {
    if (tasks.length === 0) {
        taskList.innerHTML = "<li>No tasks added yet.</li>";
        return;
    }

    taskList.innerHTML = "";

    tasks.forEach((task) => {
        const taskItem = document.createElement("li");
        taskItem.className = "task-item";

        taskItem.innerHTML = `
            <div class="task-details">
                <p class="task-text">${task.text}</p>
                <span class="task-priority ${task.priority.toLowerCase()}">${task.priority}</span>
            </div>
        `;

        taskList.appendChild(taskItem);
    });
}

function addTask() {
    const taskText = taskInput.value.trim();
    const selectedPriority = prioritySelect.value;

    if (taskText === "") {
        alert("Please enter a task before adding.");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        priority: selectedPriority,
        completed: false
    };

    tasks.push(newTask);
    renderTasks();

    taskInput.value = "";
    prioritySelect.value = "Low";
    taskInput.focus();
}

addTaskButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

renderTasks();
