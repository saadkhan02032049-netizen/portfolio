let todo_list = [];
let input_value = "";

const listArea = document.getElementById("card-body");
const myInput = document.getElementById("input");
const errorText = document.getElementById("error-text");
const taskCount = document.getElementById("task-count");
const emptyMessage = document.getElementById("empty-message");


// Load saved tasks from localStorage
const savedTasks = localStorage.getItem("todo_list");

if (savedTasks) {
    try {
        todo_list = JSON.parse(savedTasks);

        if (!Array.isArray(todo_list)) {
            todo_list = [];
        }
    } catch (error) {
        todo_list = [];
    }
}


// Input event
myInput.addEventListener("input", function (event) {
    input_value = event.target.value;
    errorText.textContent = "";
});


// Press Enter to add task
myInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        submitHandler();
    }
});


// Add task
function submitHandler() {

    const task = input_value.trim();

    // Check empty input
    if (task === "") {
        errorText.textContent =
            "Please enter a task before adding.";

        myInput.focus();
        return;
    }

    // Add new task
    todo_list.push({
        text: task,
        completed: false
    });

    // Save tasks
    saveTasks();

    // Clear input
    myInput.value = "";
    input_value = "";

    errorText.textContent = "";

    // Update list
    createList();

    // Focus input again
    myInput.focus();
}


// Create task list
function createList() {

    // Clear existing list
    listArea.innerHTML = "";

    // Show empty message
    if (todo_list.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }


    // Create every task
    todo_list.forEach(function (item, index) {

        const li = document.createElement("li");
        li.className = "task-item";


        // Task text
        const taskText = document.createElement("span");

        taskText.className = "task-text";
        taskText.textContent = item.text;


        // Completed task
        if (item.completed) {
            taskText.classList.add("completed");
        }


        // Complete / uncomplete task
        taskText.addEventListener("click", function () {

            todo_list[index].completed =
                !todo_list[index].completed;

            saveTasks();
            createList();
        });


        // Delete button
        const deleteButton =
            document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.textContent = "✕";
        deleteButton.title = "Delete task";
        deleteButton.type = "button";


        // Delete task
        deleteButton.addEventListener("click", function () {

            todo_list.splice(index, 1);

            saveTasks();
            createList();
        });


        // Add task elements
        li.appendChild(taskText);
        li.appendChild(deleteButton);

        listArea.appendChild(li);
    });


    // Update counter
    updateTaskCount();
}


// Update task counter
function updateTaskCount() {

    const total = todo_list.length;

    const completed =
        todo_list.filter(function (task) {
            return task.completed;
        }).length;


    if (total === 0) {

        taskCount.textContent = "0 tasks";

    } else {

        taskCount.textContent =
            `${completed}/${total} completed`;
    }
}


// Clear all tasks
function clearHandler() {

    // Check if there are no tasks
    if (todo_list.length === 0) {

        errorText.textContent =
            "There are no tasks to clear.";

        myInput.focus();

        return;
    }


    // Ask for confirmation
    const confirmation = confirm(
        "Are you sure you want to clear all tasks?"
    );


    if (confirmation) {

        todo_list = [];

        saveTasks();
        createList();

        errorText.textContent = "";

        myInput.focus();
    }
}


// Save tasks to localStorage
function saveTasks() {

    localStorage.setItem(
        "todo_list",
        JSON.stringify(todo_list)
    );
}


// Display tasks when page loads
createList();