// Fetch and display tasks
async function getTasks() {
  const res = await fetch('http://localhost:3000/tasks');
  const data = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  data.forEach((task, index) => {
    list.innerHTML += `
      <li>
        ${task.name}
        <button onclick="deleteTask(${index})">Delete</button>
      </li>
    `;
  });
}

// Add new task
async function addTask() {
  const input = document.getElementById("taskInput");

  const task = {
    name: input.value
  };

  await fetch('http://localhost:3000/tasks', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(task)
  });

  input.value = "";
  getTasks();
}

// Delete task
async function deleteTask(id) {
  await fetch(`http://localhost:3000/tasks/${id}`, {
    method: 'DELETE'
  });

  getTasks();
}

// Load tasks on start
getTasks();