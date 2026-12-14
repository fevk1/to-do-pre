const initialTasks = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const storageKey = "tasks";
const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const itemTemplate = document.querySelector("#to-do__item-template");
const taskElement = itemTemplate.content.querySelector(".to-do__item");

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);

  if (savedTasks === null) {
    return initialTasks;
  }

  try {
    const tasks = JSON.parse(savedTasks);
    return Array.isArray(tasks) && tasks.every((task) => typeof task === "string")
      ? tasks
      : initialTasks;
  } catch {
    return initialTasks;
  }
}

function createItem(item) {
  const clone = taskElement.cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");
  let previousText = item;

  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    saveTasks(getTasksFromDOM());
  });

  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    saveTasks(getTasksFromDOM());
  });

  editButton.addEventListener("click", () => {
    previousText = textElement.textContent;
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");
    textElement.textContent = textElement.innerText.trim() || previousText;
    saveTasks(getTasksFromDOM());
  });

  return clone;
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  itemsNamesElements.forEach((element) => {
    tasks.push(element.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function handleSubmit(event) {
  event.preventDefault();

  const task = inputElement.value.trim();
  if (!task) {
    return;
  }

  listElement.prepend(createItem(task));
  saveTasks(getTasksFromDOM());
  inputElement.value = "";
}

formElement.addEventListener("submit", handleSubmit);
loadTasks().forEach((item) => listElement.append(createItem(item)));
