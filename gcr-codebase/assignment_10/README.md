# Assignment 10 — Solutions (Q1 to Q6)

Each question is independent and has its own `index.html`, `style.css`, `script.js`, and `db.json`.
Each question uses its own JSON Server port and only its own database.

## Requirements
- Install Node.js.
- In a terminal, install JSON Server once:
  ```bash
  npm install -g json-server
  ```
- Open each question folder in VS Code.
- Start JSON Server from that folder using the command below.
- Open that folder's `index.html` with Live Server (or another local web server).

| Question | JSON Server command | API port |
|---|---|---:|
| Q1 | `json-server --watch db.json --port 3001` | 3001 |
| Q2 | `json-server --watch db.json --port 3002` | 3002 |
| Q3 | `json-server --watch db.json --port 3003` | 3003 |
| Q4 | `json-server --watch db.json --port 3004` | 3004 |
| Q5 | `json-server --watch db.json --port 3005` | 3005 |
| Q6 | `json-server --watch db.json --port 3006` | 3006 |

Run each command in a separate terminal if you want all questions running at the same time.
You can also run only the server for the question you are currently testing.

## How to test
1. Start the matching JSON Server.
2. Open `index.html` using VS Code Live Server.
3. Test the feature in the browser.
4. Keep the JSON Server terminal running while testing.

## Question notes
- **Q1:** jQuery AJAX live search (`GET /products?q=value`), loading text and empty state.
- **Q2:** `XMLHttpRequest` GET and PATCH with optimistic status update and rollback on failure.
- **Q3:** jQuery AJAX query-parameter filtering and PATCH to toggle `completed`.
- **Q4:** `fetch()` + `Promise.all()` to request all three endpoints together. Each individual request catches its own error, so `Promise.all()` can still return the successful results and the dashboard can show the required partial-data warning.
- **Q5:** Fetches `/timetable?day=Monday` (or the selected weekday) and dynamically renders subject, faculty and time.
- **Q6:** Axios GET checks whether an email exists, then Axios POST registers the new user.

## Important
The sample data is for practice. JSON Server automatically assigns IDs to newly created records.
