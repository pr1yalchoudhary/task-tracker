const addTaskBtn = document.getElementById("add-task-btn");
const taskContainer = document.getElementById("task-container");

addTaskBtn.addEventListener("click", function () {
  if (!taskContainer.querySelector('input[type="text"]')) {
    const taskInput = document.createElement("input");
    taskInput.type = "text";
    taskInput.placeholder = "Enter a task";

    taskContainer.appendChild(taskInput);

    taskInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && taskInput.value.trim()) {
        const taskText = document.createElement("p");
        taskText.textContent = taskInput.value.trim();

        taskContainer.appendChild(taskText);
        taskContainer.removeChild(taskInput);
      }
    
    const taskItem=
    });
  }
});
