const weekStrip = document.querySelector("#weekstrip");
function renderWeek() {
  weekStrip.innerHTML = "";
  const today = new Date();
  const fragment = document.createDocumentFragment();

  for (let i = -2; i <= 2; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    const dayName = date.toLocaleDateString("en-us", { weekday: "short" });
    const dayNum = date.getDate();

    const dateBlock = document.createElement("article");
    dateBlock.classList =
      "dateBlock flex flex-col gap-1 items-center shrink-0 w-15  px-4 font-bold  py-1 rounded-2xl";

    if (date.getDate() === today.getDate()) {
      dateBlock.classList.add("bg-gray-100");
    }
    dateBlock.innerHTML = ` 
            <p class="text-sm text-gray-500">${dayName}</p>
          <p class="text-lg">${dayNum}</p>`;

    fragment.appendChild(dateBlock);
  }

  weekStrip.appendChild(fragment);
}
renderWeek();

let activeContentTab = "todo";
const activeClasses = ["bg-black", "text-white"];
const inactiveClasses = ["bg-gray-200", "text-gray-500"];

const navigateTabs = document.querySelectorAll(".navigateTab");
const navigateTool = document.querySelector("#navigateTool");

navigateTool.addEventListener("click", (event) => {
  const clickedTab = event.target.closest(".navigateTab");
  if (!clickedTab) return;

  navigateTabs.forEach((elem) => {
    elem.classList.remove(...activeClasses);
    elem.classList.add(...inactiveClasses);
  });

  activeContentTab = clickedTab.id;
  clickedTab.classList.remove(...inactiveClasses);
  clickedTab.classList.add(...activeClasses);
  displayTask();
});

const dateBlocks = document.querySelector(".dateBlock");

weekStrip.addEventListener("click", (event) => {
  const clickedBlock = event.target.closest(".dateBlock");
  if (!clickedBlock) return;

  clickedBlock.classList.toggle("ring-1");
});

const menuNav = document.querySelector("#menuNav");
const menuTabs = document.querySelectorAll(".menuTab");

const activeTab = ["bg-white", "text-black"];
const inactiveTab = ["bg-gray-200", "text-neutral-600"];

menuNav.addEventListener("click", (event) => {
  const clickedTab = event.target.closest(".menuTab");
  if (!clickedTab) return;

  menuTabs.forEach((elem) => {
    elem.classList.remove(...activeTab);
    elem.classList.add(...inactiveTab);
  });

  clickedTab.classList.remove(...inactiveTab);
  clickedTab.classList.add(...activeTab);
});

const menu = document.querySelector("#menu");
const taskForm = document.querySelector("#taskForm");
const addBtn = document.querySelector("#addTask");
const dispTask = document.querySelector("#dispTask");
const todo = JSON.parse(localStorage.getItem("todo")) || [];
const completed = JSON.parse(localStorage.getItem("completed")) || [];

const displayTask = function () {
  const content = JSON.parse(localStorage.getItem(activeContentTab)) || [];
  dispTask.innerHTML = "";
  content.forEach((elem) => {
    const taskRow = document.createElement("div");
    taskRow.dataset.id = elem.id;
    if (activeContentTab === "todo") {
      taskRow.className =
        "task flex gap-3 text-lg font-serif text-balance items-center py-1.5";
      taskRow.innerHTML = `
    <input 
        type="checkbox" 
        class="task-checkbox w-5 h-5 cursor-pointer accent-black"  
      />
      <p class="">${elem.taskName}</p>
    `;
    } else {
      taskRow.innerHTML = `
        <p>${elem.taskName}</p>
        `;
    }

    dispTask.appendChild(taskRow);
  });
};
displayTask();

addBtn.addEventListener("click", (event) => {
  menu.classList.add("hidden");
  taskForm.classList.remove("hidden");
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(taskForm);
  const taskName = formData.get("taskName");
  const taskDate = formData.get("taskDate");
  if (!taskName || !taskDate) {
    return;
  }

  let isDone = false;
  const task = { taskName, taskDate, isDone, id: Date.now() };
  localStorage.setItem("todo", JSON.stringify([...todo, task]));
  todo.push(task);
  taskForm.reset();
  taskForm.classList.add("hidden");
  menu.classList.remove("hidden");
  displayTask();
});

const tasks = document.querySelectorAll(".task");
dispTask.addEventListener("change", (event) => {
  if (!event.target.classList.contains("task-checkbox")) return;

  const taskRow = event.target.closest(".task");
  const taskId = Number(taskRow.dataset.id);

  const taskIndex = todo.findIndex((elem) => elem.id === taskId);
  if (taskIndex === -1) return;
  const [doneTask] = todo.splice(taskIndex, 1);
  doneTask.isDone = true;
  completed.push(doneTask);
  localStorage.setItem("completed", JSON.stringify(completed));
  localStorage.setItem("todo", JSON.stringify(todo));

  displayTask();
});
