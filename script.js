let tasks = [
  {
    id: 1,
    title: "Design Homepage",
    priority: "High",
    status: "todo"
  },
  {
    id: 2,
    title: "Create Login Page",
    priority: "Medium",
    status: "todo"
  },
  {
    id: 3,
    title: "Build Navbar",
    priority: "High",
    status: "progress"
  },
  {
    id: 4,
    title: "Footer Section",
    priority: "Low",
    status: "progress"
  },
  {
    id: 5,
    title: "Project Setup",
    priority: "Low",
    status: "done"
  }
];

function render() {

  document.getElementById("todo").innerHTML = "";
  document.getElementById("progress").innerHTML = "";
  document.getElementById("done").innerHTML = "";

  tasks.forEach(task => {

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <span>${task.priority}</span>
      <h3>${task.title}</h3>

      <button onclick="moveLeft(${task.id})">←</button>
      <button onclick="moveRight(${task.id})">→</button>
      <button onclick="deleteTask(${task.id})">Delete</button>
    `;

    if(task.status === "todo"){
      document.getElementById("todo").appendChild(card);
    }

    if(task.status === "progress"){
      document.getElementById("progress").appendChild(card);
    }

    if(task.status === "done"){
      document.getElementById("done").appendChild(card);
    }
  });

  document.getElementById("todo-count").textContent =
    tasks.filter(t => t.status === "todo").length;

  document.getElementById("progress-count").textContent =
    tasks.filter(t => t.status === "progress").length;

  document.getElementById("done-count").textContent =
    tasks.filter(t => t.status === "done").length;
}

document.getElementById("taskForm").addEventListener("submit", function(e){

  e.preventDefault();

  const title = document.getElementById("taskTitle").value;
  const priority = document.getElementById("taskPriority").value;

  if(title.trim() === "") return;

  tasks.push({
    id: Date.now(),
    title: title,
    priority: priority,
    status: "todo"
  });

  document.getElementById("taskTitle").value = "";

  render();
});

function moveRight(id){

  const task = tasks.find(t => t.id === id);

  if(task.status === "todo"){
    task.status = "progress";
  }
  else if(task.status === "progress"){
    task.status = "done";
  }

  render();
}

function moveLeft(id){

  const task = tasks.find(t => t.id === id);

  if(task.status === "done"){
    task.status = "progress";
  }
  else if(task.status === "progress"){
    task.status = "todo";
  }

  render();
}

function deleteTask(id){

  if(confirm("Delete this task?")){
    tasks = tasks.filter(t => t.id !== id);
    render();
  }
}

render();