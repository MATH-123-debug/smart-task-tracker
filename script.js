const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const addTaskButton = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const taskSummary = document.getElementById("task-summary");
const filterButtons = document.querySelectorAll(".filter-btn");

const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskSummary() {
    const completedCount = tasks.filter((task) => task.completed).length;
    const activeCount = tasks.length - completedCount;

    taskSummary.textContent = `${tasks.length} total | ${activeCount} active | ${completedCount} completed`;
}

function renderTasks() {
    const filteredTasks = tasks.filter((task) => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    if (filteredTasks.length === 0) {
        const emptyMessage = currentFilter === "completed"
            ? "No completed tasks yet."
            : currentFilter === "active"
                ? "No active tasks right now."
                : "No tasks added yet.";

        taskList.innerHTML = `<li class="empty-state">${emptyMessage}</li>`;
        updateTaskSummary();
        return;
    }

    taskList.innerHTML = "";

    filteredTasks.forEach((task) => {
        const taskItem = document.createElement("li");
        taskItem.className = `task-item ${task.completed ? "completed" : ""}`;

        taskItem.innerHTML = `
            <div class="task-details">
                <div class="task-info">
                    <p class="task-text">${task.text}</p>
                    <span class="task-status ${task.completed ? "done" : "pending"}">
                        ${task.completed ? "Done" : "Pending"}
                    </span>
                    <span class="task-priority ${task.priority.toLowerCase()}">${task.priority}</span>
                </div>
                <div class="task-actions">
                    <button class="complete-btn" data-id="${task.id}">
                        ${task.completed ? "Undo" : "Complete"}
                    </button>
                    <button class="delete-btn" data-id="${task.id}">Delete</button>
                </div>
            </div>
        `;

        taskList.appendChild(taskItem);
    });

    updateTaskSummary();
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
    saveTasks();
    renderTasks();

    taskInput.value = "";
    prioritySelect.value = "Low";
    taskInput.focus();
}

function deleteTask(taskId) {
    const taskIndex = tasks.findIndex((task) => task.id === taskId);

    if (taskIndex !== -1) {
        tasks.splice(taskIndex, 1);
        saveTasks();
        renderTasks();
    }
}

function toggleTaskCompletion(taskId) {
    const task = tasks.find((item) => item.id === taskId);

    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

function setFilter(selectedFilter) {
    currentFilter = selectedFilter;

    filterButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.filter === selectedFilter);
    });

    renderTasks();
}

addTaskButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

taskList.addEventListener("click", (event) => {
    if (event.target.classList.contains("complete-btn")) {
        const taskId = Number(event.target.dataset.id);
        toggleTaskCompletion(taskId);
    }

    if (event.target.classList.contains("delete-btn")) {
        const taskId = Number(event.target.dataset.id);
        deleteTask(taskId);
    }
});

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        setFilter(button.dataset.filter);
    });
});

renderTasks();
