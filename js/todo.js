const form = document.getElementById("form"), input = document.getElementById("task"),
  list = document.getElementById("list"), msg = document.getElementById("msg"),
  count = document.getElementById("count");
let tasks = [];
try { tasks = JSON.parse(localStorage.getItem("tasks")) || []; } catch (e) { tasks = []; }

function save() { try { localStorage.setItem("tasks", JSON.stringify(tasks)); } catch (e) {} }

function render() {
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "todo-item";
    const box = document.createElement("input");
    box.type = "checkbox"; box.checked = t.done; box.dataset.i = i; box.setAttribute("aria-label", "Done: " + t.text);
    const span = document.createElement("span");
    span.textContent = t.text; span.className = "todo-text";
    if (t.done) span.classList.add("is-done");
    const del = document.createElement("button");
    del.textContent = "Delete"; del.dataset.del = i; del.className = "btn";
    li.append(box, span, del);
    list.appendChild(li);
  });
  const left = tasks.filter(t => !t.done).length;
  count.textContent = tasks.length ? left + " of " + tasks.length + " tasks left" : "No tasks yet. Add one above.";
  save();
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) { msg.textContent = "Enter a task before adding."; return; }
  if (tasks.some(t => t.text.toLowerCase() === text.toLowerCase())) { msg.textContent = "That task is already on the list."; return; }
  msg.textContent = "";
  tasks.push({ text, done: false });
  input.value = "";
  render();
});

list.addEventListener("click", e => {
  if (e.target.dataset.del !== undefined) { tasks.splice(+e.target.dataset.del, 1); render(); }
  else if (e.target.type === "checkbox") { tasks[+e.target.dataset.i].done = e.target.checked; render(); }
});

document.getElementById("clear").addEventListener("click", () => { tasks = tasks.filter(t => !t.done); render(); });
render();
