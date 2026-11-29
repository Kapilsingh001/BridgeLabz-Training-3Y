const API = "http://localhost:3005/timetable";
const daySelect = document.getElementById("day");
const classes = document.getElementById("classes");
const message = document.getElementById("message");

async function loadTimetable() {
  const day = daySelect.value;
  message.textContent = "Loading timetable...";
  classes.replaceChildren();
  try {
    const response = await fetch(`${API}?day=${encodeURIComponent(day)}`);
    if (!response.ok) throw new Error("Request failed");
    const data = await response.json();
    if (!data.length) { message.textContent = "No classes today."; return; }
    message.textContent = "";
    data.forEach(entry => {
      const card = document.createElement("article");
      card.className = "class-card";
      const title = document.createElement("h3");
      title.textContent = entry.subject;
      const faculty = document.createElement("p");
      faculty.className = "meta";
      faculty.textContent = `Faculty: ${entry.faculty}`;
      const time = document.createElement("p");
      time.className = "meta";
      time.textContent = `Time: ${entry.time}`;
      card.append(title, faculty, time);
      classes.append(card);
    });
  } catch (error) {
    message.textContent = "Could not load timetable. Check JSON Server.";
  }
}
daySelect.addEventListener("change", loadTimetable);
loadTimetable();
