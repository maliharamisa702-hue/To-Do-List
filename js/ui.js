export function showTasks(tasks) 
{
    let list = document.getElementById("taskList");
    list.innerHTML = "";
    if (tasks.length === 0)
       {
        list.innerHTML = "<li>No tasks found!</li>";
       }
    for (let i = 0; i < tasks.length; i++) 
      {
        let li = document.createElement("li");
        li.innerHTML = `
            <span>${tasks[i].title}</span>
            <button class="complete">Complete</button>
            <button class="delete">Delete</button>
        `;
        if (tasks[i].completed)
         {
            li.classList.add("done");
        }
        li.querySelector(".complete").addEventListener("click", function() 
        {
            tasks[i].completed = !tasks[i].completed;
            showTasks(tasks);
        });
        li.querySelector(".delete").addEventListener("click", function() 
        {
            tasks.splice(i, 1);
            showTasks(tasks);
        });
        list.appendChild(li);
    }
    let completed = 0;
    for (let i = 0; i < tasks.length; i++) 
      {
        if (tasks[i].completed)
         {
            completed++;
        }
    }
    document.getElementById("count").innerText =
        completed + " of " + tasks.length + " completed";
}
export function showMessage(message) 
{
    document.getElementById("message").innerText = message;
}
