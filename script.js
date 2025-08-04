let tasks = [];

function addTask() {
  const text = document.getElementById('taskInput').value.trim();
  const time = document.getElementById('taskDateTime').value;
  const priority = document.getElementById('priority').value;

  if (!text || !time) {
    alert("Please enter both task and time.");
    return;
  }

  const task = {
    text,
    time,
    priority,
    completed: false,
    id: Date.now()
  };

  tasks.push(task);
  document.getElementById('taskInput').value = '';
  document.getElementById('taskDateTime').value = '';
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';

  let filteredTasks = [...tasks];

  const filterVal = document.getElementById('filter').value;
  const searchVal = document.getElementById('searchInput').value.toLowerCase();
  const sortVal = document.getElementById('sort').value;

  // Filter
  if (filterVal === 'completed') {
    filteredTasks = filteredTasks.filter(t => t.completed);
  } else if (filterVal === 'pending') {
    filteredTasks = filteredTasks.filter(t => !t.completed);
  }

  // Search
  filteredTasks = filteredTasks.filter(t => t.text.toLowerCase().includes(searchVal));

  // Sort
  filteredTasks.sort((a, b) => {
    return sortVal === 'newest' ? b.id - a.id : a.id - b.id;
  });

  for (let task of filteredTasks) {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';
    li.innerHTML = `
      <div class="task-text">${task.text}</div>
      <div class="task-meta">
        ⏰ ${new Date(task.time).toLocaleString()} | 🔥 Priority: ${task.priority}
      </div>
      <div class="task-buttons">
        <button class="complete" onclick="toggleComplete(${task.id})">✔</button>
        <button class="edit" onclick="editTask(${task.id})">✏</button>
        <button onclick="deleteTask(${task.id})">🗑</button>
      </div>
    `;
    list.appendChild(li);
  }
}

function toggleComplete(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.completed = !task.completed;
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    const newText = prompt("Edit Task", task.text);
    if (newText !== null && newText.trim() !== '') {
      task.text = newText.trim();
      renderTasks();
    }
  }
}

function searchTasks() {
  renderTasks();
}

function filterTasks() {
  renderTasks();
}

function sortTasks() {
  renderTasks();
}
