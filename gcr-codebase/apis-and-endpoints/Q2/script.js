const API = "http://localhost:3002/employees";
const list = document.getElementById("employees");
const message = document.getElementById("message");

function loadEmployees() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", API);
  xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
      message.textContent = "";
      JSON.parse(xhr.responseText).forEach(renderEmployee);
    } else message.textContent = "Unable to fetch employees.";
  };
  xhr.onerror = () => message.textContent = "Network error. Check JSON Server.";
  xhr.send();
}

function renderEmployee(employee) {
  const row = document.createElement("div");
  row.className = "employee";
  const name = document.createElement("strong");
  name.textContent = employee.name;
  const status = document.createElement("span");
  status.className = `status ${employee.status}`;
  status.textContent = employee.status.toUpperCase();
  const button = document.createElement("button");
  button.textContent = "Toggle status";
  button.addEventListener("click", () => toggleStatus(employee, status, button));
  row.append(name, status, button);
  list.appendChild(row);
}

function toggleStatus(employee, statusElement, button) {
  const oldStatus = employee.status;
  const newStatus = oldStatus === "active" ? "inactive" : "active";
  // Optimistic UI update; revert if PATCH fails.
  employee.status = newStatus;
  statusElement.textContent = newStatus.toUpperCase();
  statusElement.className = `status ${newStatus}`;
  button.disabled = true;

  const xhr = new XMLHttpRequest();
  xhr.open("PATCH", `${API}/${employee.id}`);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.onload = () => {
    button.disabled = false;
    if (xhr.status < 200 || xhr.status >= 300) revert();
  };
  xhr.onerror = revert;
  xhr.send(JSON.stringify({ status: newStatus }));

  function revert() {
    employee.status = oldStatus;
    statusElement.textContent = oldStatus.toUpperCase();
    statusElement.className = `status ${oldStatus}`;
    button.disabled = false;
    message.textContent = "Update failed. The previous status was restored.";
  }
}
loadEmployees();
