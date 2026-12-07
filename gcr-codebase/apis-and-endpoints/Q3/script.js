const API = "http://localhost:3003/tasks";

function loadTasks() {
  const selected = $("#filter").val();
  const params = {};
  if (selected) {
    const [key, value] = selected.split("=");
    params[key] = value;
  }
  $("#message").text("Loading tasks...");
  $.ajax({ url: API, method: "GET", data: params, dataType: "json" })
    .done(tasks => {
      const list = $("#tasks").empty();
      $("#message").text(tasks.length ? "" : "No tasks match this filter.");
      tasks.forEach(task => {
        const item = $("<li>");
        const checkbox = $("<input>", { type: "checkbox", checked: task.completed });
        const title = $("<span>", { text: task.title, class: `task-title ${task.completed ? "done" : ""}` });
        const priority = $("<span>", { text: task.priority, class: "priority" });
        checkbox.on("change", function () {
          const newValue = this.checked;
          title.toggleClass("done", newValue);
          $.ajax({
            url: `${API}/${task.id}`, method: "PATCH",
            contentType: "application/json", data: JSON.stringify({ completed: newValue })
          }).fail(() => {
            checkbox.prop("checked", !newValue);
            title.toggleClass("done", !newValue);
            $("#message").text("Could not update task. Please try again.");
          });
        });
        item.append(checkbox, title, priority);
        list.append(item);
      });
    })
    .fail(() => $("#message").text("Could not load tasks. Is JSON Server running?"));
}
$("#filter").on("change", loadTasks);
$(loadTasks);
