let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const priority = document.getElementById("priority");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const searchTask = document.getElementById("searchTask");

const searchBtn = document.getElementById("searchBtn")
const totalTask = document.getElementById("totalTask");
const completedTask = document.getElementById("completedTask");
const pendingTask = document.getElementById("pendingTask");
const progress = document.getElementById("progress");

const emptyMessage = document.getElementById("emptyMessage");

let currentFilter = "all";

displayTasks();

addTaskBtn.addEventListener("click", () => { 

    if(taskInput.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: taskInput.value,
        date: taskDate.value,
        priority: priority.value,
        completed: false
    });

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";
    priority.value = "High";

    displayTasks();

});

function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function displayTasks(){

    taskList.innerHTML = "";

    let keyword = searchTask.value.toLowerCase();

    let filtered = tasks.filter(task=>{

        let search = task.text.toLowerCase().includes(keyword);

        let filter = true;

        if(currentFilter === "completed"){
            filter = task.completed;
        }

        if(currentFilter === "pending"){
            filter = !task.completed;
        }

        return search && filter;

    });

    if(filtered.length === 0){

        emptyMessage.style.display = "block";

    }else{

        emptyMessage.style.display = "none";

    }

    filtered.forEach(task=>{

        let li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `

        <div class="task-info">

            <h3>${task.text}</h3>

            <p>📅 ${task.date || "No Due Date"}</p>

            <p class="priority-${task.priority.toLowerCase()}">
                ${task.priority}
            </p>

        </div>

        <div class="actions">

            <button class="complete-btn"
            onclick="toggleTask(${task.id})">

            <i class="fa-solid fa-check"></i>

            </button>

            <button class="edit-btn"
            onclick="editTask(${task.id})">

            <i class="fa-solid fa-pen"></i>

            </button>

            <button class="delete-btn"
            onclick="deleteTask(${task.id})">

            <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

    updateStats();

}
// Complete Task
function toggleTask(id){

    tasks.forEach(task=>{

        if(task.id === id){
            task.completed = !task.completed;
        }

    });

    saveTasks();
    displayTasks();

}

// Delete Task
function deleteTask(id){

    if(confirm("Delete this task?")){

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        displayTasks();

    }

}

// Edit Task
function editTask(id){

    let task = tasks.find(task => task.id === id);

    let updatedTask = prompt("Edit Task", task.text);

    if(updatedTask !== null && updatedTask.trim() !== ""){

        task.text = updatedTask;

        saveTasks();
        displayTasks();

    }

}

// Search
//searchTask.addEventListener("keyup", displayTasks);
displayTasks();

searchBtn.addEventListener("click", () => {
    displayTasks();
});

// Enter key search
searchTask.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        displayTasks();
    }
});

// Filter Buttons
document.getElementById("allBtn").addEventListener("click",()=>{

    currentFilter = "all";
    displayTasks();

});

document.getElementById("pendingBtn").addEventListener("click",()=>{

    currentFilter = "pending";
    displayTasks();

});

document.getElementById("completedBtn").addEventListener("click",()=>{

    currentFilter = "completed";
    displayTasks();

});

// Statistics
function updateStats(){

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    totalTask.innerText = total;
    completedTask.innerText = completed;
    pendingTask.innerText = pending;

    let percentage = 0;

    if(total > 0){
        percentage = (completed / total) * 100;
    }

    progress.style.width = percentage + "%";

}

// Clear Completed
document.getElementById("clearCompleted").addEventListener("click",()=>{

    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    displayTasks();

});

// Dark Mode
document.getElementById("themeBtn").addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

});