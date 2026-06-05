const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function addTask(){

    const taskInput =
        document.getElementById("taskInput");

    const taskDate =
        document.getElementById("taskDate");

    if(taskInput.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: taskInput.value,
        date: taskDate.value,
        completed:false
    });

    saveTasks();
    renderTasks();

    taskInput.value="";
    taskDate.value="";
}

function renderTasks(){

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        const li=document.createElement("li");

        li.innerHTML=`
            <div class="task-content">

                <div>
                    <h3 class="${
                        task.completed
                        ? "completed"
                        : ""
                    }">
                        ${task.text}
                    </h3>

                    <div class="date">
                        ${task.date
                        ? task.date.replace("T"," ")
                        : "No Date"}
                    </div>
                </div>

                <div class="buttons">

                    <button
                    class="complete"
                    onclick="toggleComplete(${index})">
                    ✓
                    </button>

                    <button
                    class="edit"
                    onclick="editTask(${index})">
                    Edit
                    </button>

                    <button
                    class="delete"
                    onclick="deleteTask(${index})">
                    Delete
                    </button>

                </div>

            </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleComplete(index){

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function editTask(index){

    const updatedTask = prompt(
        "Edit Task",
        tasks[index].text
    );

    if(updatedTask !== null &&
       updatedTask.trim() !== ""){

        tasks[index].text = updatedTask;

        saveTasks();
        renderTasks();
    }
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    renderTasks();
}