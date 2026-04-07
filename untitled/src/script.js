let tasks = [];

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Enter a task!");
    return;
  }

  const task = {
    text: taskText,
    completed: false
  };

  tasks.push(task);
  input.value = "";

  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}">
        ${task.text}
      </span>
      <input type="checkbox" 
        ${task.completed ? "checked" : ""} 
        onclick="toggleTask(${index})">
    `;

    list.appendChild(li);
  });

  updateProgress();
}

function updateProgress() {
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;

  const percent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  document.getElementById("progressText").innerText = percent + "% Completed";
  document.getElementById("progressFill").style.width = percent + "%";
}