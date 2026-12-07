
let tasks = JSON.parse(
    localStorage.getItem("taskflowTasks") || "[]"
);

const taskInput = document.querySelector(".task-input input");
const searchInput = document.querySelector(".filters input");
const filter = document.querySelector(".filters select");
const taskList = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem(
        "taskflowTasks",
        JSON.stringify(tasks)
    );
}

function addTask() {
    const name = taskInput.value.trim();

    if (name === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: name,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    displayTasks();
}

function toggleTask(index) {
    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

function displayTasks() {
    taskList.innerHTML = "";

    const search = searchInput.value.toLowerCase();
    const status = filter.value.toLowerCase();

    tasks.forEach((task, index) => {

        if (!task.name.toLowerCase().includes(search))
            return;

        if (status === "completed" && !task.completed)
            return;

        if (status === "pending" && task.completed)
            return;

        const li = document.createElement("li");

        const name = document.createElement("span");
        name.textContent = task.name;

        if (task.completed) {
            name.classList.add("completed");
        }

        const complete = document.createElement("button");

        complete.textContent =
            task.completed ? "Undo" : "Done";

        complete.onclick = () => toggleTask(index);

        const remove = document.createElement("button");

        remove.textContent = "Delete";
        remove.className = "delete-btn";
        remove.onclick = () => deleteTask(index);

        li.append(name, complete, remove);
        taskList.appendChild(li);
    });

    updateDashboard();
}

function updateDashboard() {
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round(completed / total * 100);

    document.querySelector(".stats .card h2")
        .textContent = total;

    document.getElementById("completed")
        .textContent = completed;

    document.getElementById("pending")
        .textContent = pending;

    document.getElementById("percentage")
        .textContent = percentage + "%";

    document.getElementById("progress")
        .style.width = percentage + "%";
}

document.querySelector(".task-input button")
    .onclick = addTask;

searchInput.oninput = displayTasks;
filter.onchange = displayTasks;

taskInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

displayTasks();
