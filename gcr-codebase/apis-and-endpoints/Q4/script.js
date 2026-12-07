const BASE = "http://localhost:3004";
const endpoints = [
  { key: "users", url: `${BASE}/users` },
  { key: "orders", url: `${BASE}/orders` },
  { key: "products", url: `${BASE}/products` }
];

async function loadDashboard() {
  // Promise.all starts all three requests together. Each request catches its
  // own error so one failed endpoint does not hide the other successful data.
  const requests = endpoints.map(item =>
    fetch(item.url)
      .then(response => {
        if (!response.ok) throw new Error(`${item.key} request failed`);
        return response.json();
      })
      .catch(() => null)
  );

  const results = await Promise.all(requests);
  let hasError = false;

  results.forEach((data, index) => {
    const element = document.getElementById(endpoints[index].key);
    element.classList.remove("skeleton");
    if (data !== null) element.textContent = data.length;
    else {
      element.textContent = "—";
      hasError = true;
    }
  });

  if (hasError) {
    document.getElementById("warning").textContent = "Some data could not be loaded.";
  }
}
loadDashboard();
