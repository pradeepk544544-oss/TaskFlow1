
const themes = [
    "midnight",
    "black",
    "forest",
    "lavender",
    "ocean",
    "light",
    "anime"
];

const themeIcons = [
    "✧",
    "◈",
    "✦",
    "◇",
    "☼",
    "❋",
    "桜"
];

const themeBtn = document.getElementById("theme-btn");
const addBtn = document.getElementById("add-btn");
const modal = document.getElementById("modal");
const taskInput = document.getElementById("task-input");
const saveBtn = document.getElementById("save-btn");
const cancelBtn = document.getElementById("cancel-btn");
const taskList = document.getElementById("task-list");

// ANIME AS DEFAULT THEME
if (!localStorage.getItem("defaultThemeUpdated")) {
    localStorage.setItem("theme", "anime");
    localStorage.setItem("defaultThemeUpdated", "true");
}

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentTheme = localStorage.getItem("theme") || "anime";

// SAVE TASKS
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// APPLY THEME
function applyTheme() {
    document.body.dataset.theme = currentTheme;

    const index = themes.indexOf(currentTheme);
    themeBtn.textContent = themeIcons[index] || "✧";
}

// CHANGE THEME
function changeTheme() {
    const index = themes.indexOf(currentTheme);

    currentTheme = themes[(index + 1) % themes.length];

    localStorage.setItem("theme", currentTheme);
    applyTheme();
}

// OPEN MODAL
function openModal() {
    modal.classList.remove("hidden");
    taskInput.value = "";
    taskInput.focus();
}

// CLOSE MODAL
function closeModal() {
    modal.classList.add("hidden");
}

// ADD TASK
function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
        taskInput.focus();
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    saveTasks();
    renderTasks();
    closeModal();
}

// CREATE SAKURA FLOWER BURST
function createSakuraBurst(item) {
    const burst = document.createElement("div");
    burst.className = "sakura-burst";

    for (let i = 0; i < 48; i++) {
        const petal = document.createElement("span");
        petal.className = "burst-petal";

        const angle = (Math.PI * 2 * i) / 48;
        const distance = 100 + Math.random() * 180;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        petal.style.setProperty("--x", `${x}px`);
        petal.style.setProperty("--y", `${y}px`);
        petal.style.setProperty(
            "--rotation",
            `${Math.random() * 900 - 450}deg`
        );
        petal.style.setProperty(
            "--delay",
            `${Math.random() * 0.2}s`
        );

        burst.appendChild(petal);
    }

    item.appendChild(burst);
}

// COMPLETE / UNCOMPLETE TASK
function toggleTask(id, item) {
    const task = tasks.find(t => t.id === id);

    if (!task || item.classList.contains("animating")) {
        return;
    }

    if (!task.completed) {
        item.classList.add("animating");

        const checkbox = item.querySelector(".task-checkbox");
        checkbox.textContent = "✓";

        if (currentTheme === "anime") {
            createSakuraBurst(item);
        }

        setTimeout(() => {
            task.completed = true;
            saveTasks();
            renderTasks();
        }, 1550);

    } else {
        task.completed = false;
        saveTasks();
        renderTasks();
    }
}

// DELETE TASK
function deleteTask(id, item) {
    if (item.classList.contains("deleting")) return;

    item.classList.add("deleting");

    setTimeout(() => {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
    }, 300);
}

// DISPLAY TASKS
function renderTasks() {
    taskList.innerHTML = "";

    const sortedTasks = [...tasks].sort(
        (a, b) => Number(a.completed) - Number(b.completed)
    );

    sortedTasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "task-item";

        if (task.completed) {
            item.classList.add("completed");
        }

        // CHECKBOX
        const checkbox = document.createElement("button");
        checkbox.className = "task-checkbox";
        checkbox.textContent = task.completed ? "✓" : "";

        checkbox.setAttribute(
            "aria-label",
            task.completed ? "Mark incomplete" : "Complete task"
        );

        checkbox.addEventListener("click", () => {
            toggleTask(task.id, item);
        });

        // TASK TEXT
        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.text;

        // DELETE BUTTON
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "×";

        deleteBtn.setAttribute("aria-label", "Delete task");

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id, item);
        });

        item.append(checkbox, text, deleteBtn);
        taskList.appendChild(item);
    });
}

// EVENT LISTENERS
themeBtn.addEventListener("click", changeTheme);
addBtn.addEventListener("click", openModal);
saveBtn.addEventListener("click", addTask);
cancelBtn.addEventListener("click", closeModal);

// KEYBOARD SHORTCUTS
taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") addTask();
    if (event.key === "Escape") closeModal();
});

// CLOSE MODAL ON OUTSIDE CLICK
modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});

// CHECK THEME
if (!themes.includes(currentTheme)) {
    currentTheme = "anime";
    localStorage.setItem("theme", "anime");
}

// INITIALIZE
applyTheme();
renderTasks();
