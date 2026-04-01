(function () {
  let todos = [];

  const heading = document.createElement("div");
  heading.innerHTML = "TO-DO LIST";
  heading.style.backgroundColor = "grey";
  heading.style.marginLeft = "20px";
  heading.style.fontSize = "20px";
  heading.style.padding = "10px";
  heading.style.fontWeight = "bold";
  heading.style.color = "white";
  heading.style.width = '300px';

  const textField = document.createElement("input");
  textField.type = "text";
  textField.id = "todo_textfield";
  textField.placeholder = "Enter your todo...";
  const Todo_text_id = "todo_textfield";
  textField.style.marginTop = "30px";
  textField.style.marginLeft = "20px";

  const button = document.createElement("button");
  button.innerText = "Add todo";
  button.style.backgroundColor = "orange";
  button.style.marginLeft = "20px";
  button.addEventListener("click", function () {
    const input = document.getElementById(Todo_text_id);
    if (!input.value) return;

    todos = [input.value, ...todos];
    input.value = "";
    renderTodos();
  });

  // Create a single parent container for todos
  const todoListContainer = document.createElement("div");
  todoListContainer.id = "todo_list";

  function renderTodos() {
    // Clear old todos
    todoListContainer.innerHTML = "";

    todos.forEach((todo, index) => {
      const elem = document.createElement("div");
      elem.className = "todo_row";
      elem.innerText = todo;
        elem.style.marginLeft = "20px";
      console.log("elem", elem);

      const deleteButton = document.createElement("button");
      deleteButton.style.backgroundColor = "Grey";
      deleteButton.style.marginLeft = "20px";
      deleteButton.innerText = "Delete todo";

      const updateButton = document.createElement("button");
      updateButton.style.backgroundColor = "sky blue";
      updateButton.style.marginLeft = "20px";
      updateButton.innerText = "Edit todo";
      console.log("todos", todos);

      deleteButton.addEventListener("click", function () {
        alert("Do you really want to delete this todo");
        // Remove the clicked todo
        todos = todos.filter((_, i) => i !== index);
        renderTodos();
      });

      updateButton.addEventListener("click", function () {
        // alert("Do you really want to modify this todo");
        const newValue = prompt("Update the todo:", todos[index]);
        if (newValue !== null && newValue.trim() !== "") {
          todos[index] = newValue.trim();
          renderTodos();
        }
      });

      todoListContainer.append(elem);
      todoListContainer.append(deleteButton);
      todoListContainer.append(updateButton);
       //todoListContainer.append(heading);
    });
  }

  function addToUI(element) {
    const todo = document.getElementById("todo");
    todo.append(element);
  }

  // Append input, button, and todo container once
  addToUI(heading)
  addToUI(textField);
  addToUI(button);
  addToUI(todoListContainer);
  // addToUI(deleteButton);
})();
