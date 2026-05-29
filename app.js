const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function loadEventListeners() {

    // Add Task
    addBtn.addEventListener("click", addTask);
    taskList.addEventListener("click", deleteTask);
    taskList.addEventListener("click",editTask);
}

function addTask(e) {

    e.preventDefault();

    if (taskInput.value === "") {
        alert("Please fill the required fields");
    }
    else {

        // Create li
        const li = document.createElement("li");

         // Add task text
        li.appendChild(document.createTextNode(taskInput.value + " "));

        // Create delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn"
        deleteBtn.innerText = "Delete";

        // create edit button
        const editBtn = document.createElement("button")
        editBtn.className = "edit-btn"
        editBtn.innerText = "Edit";

        // Append button to li
        li.appendChild(deleteBtn);
        li.appendChild(editBtn)

        // Append li to task list
        taskList.appendChild(li);
        

        // Clear input
        taskInput.value = "";

    }
}

function deleteTask(e) {

    if (e.target.classList.contains("delete-btn")) {

        e.target.parentElement.remove();
    }
}

function editTask(e){
    if(e.target.classList.contains("edit-btn")){
        const li = e.target.parentElement;
        taskInput.value =li.firstChild.textContent;
        li.remove()
    }
}

loadEventListeners();


