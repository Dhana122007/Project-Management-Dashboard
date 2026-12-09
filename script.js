
let tasks = [];

function addTask() {
    let input = document.getElementById("taskInput");
    let priority = document.getElementById("priority");

    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: input.value,
        priority: priority.value,
        completed: false
    });

    input.value = "";
    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let name = document.createElement("span");
        name.textContent = task.name + " - " + task.priority;

        if (task.completed) {
            name.style.textDecoration = "line-through";
        }

        let complete = document.createElement("button");
        complete.textContent = task.completed ? "Completed" : "Complete";
        complete.onclick = function() {
            task.completed = !task.completed;
            displayTasks();
        };

        let remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.onclick = function() {
            tasks.splice(index, 1);
            displayTasks();
        };

        li.append(name, complete, remove);
        list.appendChild(li);
    });

    document.getElementById("total").textContent = tasks.length;

    document.getElementById("completed").textContent =
        tasks.filter(task => task.completed).length;
}
