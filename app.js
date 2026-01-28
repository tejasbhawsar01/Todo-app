document.addEventListener("DOMContentLoaded", () => {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const taskList = document.getElementById("task-list");
  const input = document.getElementById("taskinput");
  const numbers = document.getElementById("numbers");
  const progress = document.getElementById("progress");
  const addBtn = document.getElementById("newtask");

  const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  };

  const updateStats = () => {
    const completed = tasks.filter((t) => t.completed).length;
    const total = tasks.length;

    numbers.textContent = `${completed}/${total}`;
    progress.style.width = total === 0 ? "0%" : `${(completed / total) * 100}%`;

    if (total > 0 && completed === total) {
      blastConfetti();
    }
  };

  const renderTasks = () => {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
      const li = document.createElement("li");

      li.innerHTML = `
        <div class="taskItem">
          <div class="task ${task.completed ? "completed" : ""}">
            <input type="checkbox" class="checkbox" ${
              task.completed ? "checked" : ""
            }>
            <p class="taskText">${task.text}</p>
          </div>
          <div class="icons">
            <img src="./img/edit.png" class="edit" alt="edit">
            <img src="./img/bin.png" class="delete" alt="delete">
          </div>
        </div>
      `;

      // ✅ CHECKBOX
      li.querySelector(".checkbox").addEventListener("change", () => {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
        updateStats();
      });

      // ✏️ EDIT (INLINE)
      li.querySelector(".edit").addEventListener("click", () => {
        const taskText = li.querySelector(".taskText");

        if (task.completed) return; // optional: block editing completed tasks

        taskText.contentEditable = true;
        taskText.focus();

        taskText.addEventListener(
          "keydown",
          (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              taskText.blur();
            }
          },
          { once: true }
        );

        taskText.addEventListener(
          "blur",
          () => {
            taskText.contentEditable = false;
            const newText = taskText.textContent.trim();

            if (newText) {
              tasks[index].text = newText;
              saveTasks();
            }

            renderTasks();
            updateStats();
          },
          { once: true }
        );
      });

      // 🗑 DELETE
      li.querySelector(".delete").addEventListener("click", () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
        updateStats();
      });

      taskList.appendChild(li);
    });
  };

  // ➕ ADD TASK
  addBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    tasks.push({ text, completed: false });
    input.value = "";
    saveTasks();
    renderTasks();
    updateStats();
  });

  const blastConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  renderTasks();
  updateStats();
});
