import { getTasks } from "./api.js";
import { showTasks, showMessage } from "./ui.js";
let tasks = [];
let routineTasks = [
    "Wake Up Early",
    "Pray Fajr",
    "Eat Breakfast",
    "Attend University",
    "Pray Dhuhr",
    "Eat Lunch",
    "Study CSE",
    "Pray Asr",
    "Exercise",
    "Pray Maghrib"
];
async function loadTasks() 
{
    try 
    {
        showMessage("Loading tasks...");
        tasks = await getTasks();
        for (let i = 0; i < tasks.length; i++) {
            tasks[i].title = routineTasks[i];
        }
        showMessage("");
        showTasks(tasks);
    }
    catch (error)
     {
        showMessage("Something went wrong!");
    }
}

// Add new task
document.getElementById("taskForm").addEventListener("submit", function(event) 
{
    event.preventDefault();
    let input = document.getElementById("taskInput");
    let title = input.value.trim();
    if (title === "")
       {
        showMessage("Please enter a task!");
        return;
    }
    let newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };
    tasks.push(newTask);
    input.value = "";
    showMessage("");
    showTasks(tasks);
});
// Start application
loadTasks();
