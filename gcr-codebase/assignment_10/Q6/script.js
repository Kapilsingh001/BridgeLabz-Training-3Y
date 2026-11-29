const API = "http://localhost:3006/users";
const form = document.getElementById("form");
const message = document.getElementById("message");

form.addEventListener("submit", async event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  message.textContent = "Checking email...";
  const button = form.querySelector("button");
  button.disabled = true;

  try {
    const check = await axios.get(API, { params: { email } });
    if (check.data.length > 0) {
      message.textContent = "Email already registered.";
      message.style.color = "#b42318";
      return;
    }
    await axios.post(API, { name, email });
    message.textContent = "Registration successful!";
    message.style.color = "#16834b";
    form.reset();
  } catch (error) {
    message.textContent = "Something went wrong. Is JSON Server running?";
    message.style.color = "#b42318";
  } finally {
    button.disabled = false;
  }
});
