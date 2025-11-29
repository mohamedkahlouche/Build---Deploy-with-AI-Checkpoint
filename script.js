class TodoApp {
  constructor() {
    this.todos = JSON.parse(localStorage.getItem("todos")) || [];
    this.currentFilter = "all";
    this.initializeElements();
    this.bindEvents();
    this.render();
  }

  initializeElements() {
    this.todoInput = document.getElementById("todoInput");
    this.addBtn = document.getElementById("addBtn");
    this.todoList = document.getElementById("todoList");
    this.filterBtns = document.querySelectorAll(".filter-btn");
    this.taskCount = document.getElementById("taskCount");
    this.clearCompletedBtn = document.getElementById("clearCompleted");
  }

  bindEvents() {
    this.addBtn.addEventListener("click", () => this.addTodo());
    this.todoInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.addTodo();
    });

    this.filterBtns.forEach((btn) => {
      btn.addEventListener("click", (e) =>
        this.setFilter(e.target.dataset.filter)
      );
    });

    this.clearCompletedBtn.addEventListener("click", () =>
      this.clearCompleted()
    );
  }

  addTodo() {
    const text = this.todoInput.value.trim();
    if (text) {
      this.todos.push({
        id: Date.now(),
        text: text,
        completed: false,
      });
      this.todoInput.value = "";
      this.saveToLocalStorage();
      this.render();
    }
  }

  toggleTodo(id) {
    this.todos = this.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this.saveToLocalStorage();
    this.render();
  }

  deleteTodo(id) {
    this.todos = this.todos.filter((todo) => todo.id !== id);
    this.saveToLocalStorage();
    this.render();
  }

  setFilter(filter) {
    this.currentFilter = filter;
    this.filterBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    this.render();
  }

  clearCompleted() {
    this.todos = this.todos.filter((todo) => !todo.completed);
    this.saveToLocalStorage();
    this.render();
  }

  getFilteredTodos() {
    switch (this.currentFilter) {
      case "active":
        return this.todos.filter((todo) => !todo.completed);
      case "completed":
        return this.todos.filter((todo) => todo.completed);
      default:
        return this.todos;
    }
  }

  render() {
    const filteredTodos = this.getFilteredTodos();

    this.todoList.innerHTML = filteredTodos
      .map(
        (todo) => `
            <li class="todo-item ${todo.completed ? "completed" : ""}">
                <input type="checkbox" class="todo-checkbox" 
                    ${todo.completed ? "checked" : ""} 
                    onchange="app.toggleTodo(${todo.id})">
                <span class="todo-text">${todo.text}</span>
                <button class="delete-btn" onclick="app.deleteTodo(${todo.id})">
                    Delete
                </button>
            </li>
        `
      )
      .join("");

    const activeCount = this.todos.filter((todo) => !todo.completed).length;
    this.taskCount.textContent = `${activeCount} ${
      activeCount === 1 ? "task" : "tasks"
    } remaining`;
  }

  saveToLocalStorage() {
    localStorage.setItem("todos", JSON.stringify(this.todos));
  }
}

// Initialize the app
const app = new TodoApp();
