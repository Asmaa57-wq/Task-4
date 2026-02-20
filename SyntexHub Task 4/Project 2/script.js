let draggedTask = null;

document.addEventListener("DOMContentLoaded", loadTasks);

function addTask(status) {
  const text = prompt("Enter task name:");
  if (!text) return;

  const task = createTask(text);
  document
    .querySelector(`.column[data-status="${status}"] .task-list`)
    .appendChild(task);

  saveTasks();
}

function createTask(text) {
  const div = document.createElement("div");
  div.className = "task";
  div.draggable = true;
  div.textContent = text;

  div.addEventListener("dragstart", () => {
    draggedTask = div;
  });

  return div;
}

function allowDrop(e) {
  e.preventDefault();
}

function drop(e) {
  e.preventDefault();
  if (draggedTask) {
    e.target.closest(".task-list").appendChild(draggedTask);
    draggedTask = null;
    saveTasks();
  }
}

function saveTasks() {
  const data = {};
  document.querySelectorAll(".column").forEach(column => {
    const status = column.dataset.status;
    data[status] = [];
    column.querySelectorAll(".task").forEach(task => {
      data[status].push(task.textContent);
    });
  });
  localStorage.setItem("kanbanData", JSON.stringify(data));
}

function loadTasks() {
  const data = JSON.parse(localStorage.getItem("kanbanData"));
  if (!data) return;

  Object.keys(data).forEach(status => {
    const list = document.querySelector(
      `.column[data-status="${status}"] .task-list`
    );
    data[status].forEach(text => {
      list.appendChild(createTask(text));
    });
  });
}
