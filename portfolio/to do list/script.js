let todo_list = [];

let input_value = "";

const listArea = document.getElementById("card-body");

const myInput = document.getElementById("input");

const errorText = document.getElementById("error-text");

const taskCount = document.getElementById("task-count");

const emptyMessage = document.getElementById("empty-message");


const savedTasks = localStorage.getItem("todo_list");

if (savedTasks) {
    todo_list = JSON.parse(savedTasks);
}

myInput.addEventListener("input", function (event) {

    input_value = event.target.value;

    errorText.textContent = "";

});

myInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        submitHandler();
    }

});

function submitHandler() {

    const task = input_value.trim();

    if (!task) {

        errorText.textContent =
            "Please enter a task before adding.";

        myInput.focus();

        return;
    }


    todo_list.push({

        text: task,

        completed: false

    });

    saveTasks();

    myInput.value = "";

    input_value = "";

    errorText.textContent = "";

    createList();

}

function createList() {


    listArea.innerHTML = "";


    if (todo_list.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

    todo_list.forEach(function (item, index) {

        const li = document.createElement("li");

        li.className = "task-item";

        const taskText = document.createElement("span");

        taskText.className = "task-text";

        taskText.textContent = item.text;

        if (item.completed) {

            taskText.classList.add("completed");

        }

        taskText.addEventListener("click", function () {

            todo_list[index].completed =
                !todo_list[index].completed;

            saveTasks();

            createList();

        });

        const deleteButton =
            document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.innerHTML = "✕";

        deleteButton.title = "Delete task";

        deleteButton.addEventListener("click", function () {

            todo_list.splice(index, 1);

            saveTasks();

            createList();

        });

        li.appendChild(taskText);

        li.appendChild(deleteButton);

        listArea.appendChild(li);

    });

    updateTaskCount();

}

function updateTaskCount() {

    const total = todo_list.length;

    const completed =
        todo-list.filter(task => task.completed).length;


    if (total === 0) {

        taskCount.textContent = "0 tasks";

    } else {

        taskCount.textContent =
            `${completed}/${total} completed`;

    }

}

function clearHandler() {

    if (todo-list.length === 0) {

        errorText.textContent =
            "There are no tasks to clear.";

        return;
    }


    const confirmation =
        confirm("Are you sure you want to clear all tasks?");


    if (confirmation) {

        todo_list = [];

        saveTasks();

        createList();

        errorText.textContent = "";

    }

}

function saveTasks() {

    localStorage.setItem(
        "todo_list",
        JSON.stringify(todo_list)
    );

}

createList();