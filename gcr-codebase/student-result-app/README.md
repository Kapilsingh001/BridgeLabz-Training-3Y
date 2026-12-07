# Student Result Management System

A React app to **Add, View, Edit and Delete** student results (Name, Section, Marks, Grade), using:

- React components + `useState` only (no `useEffect`)
- JSON Server as the backend (`db.json`)
- Fetch API for all CRUD requests (GET, POST, PUT, DELETE)

## How to run

You need **two terminals**, both inside this folder.

```bash
npm install          # first time only

npm run server       # Terminal 1: JSON Server on http://localhost:5000/students
npm start            # Terminal 2: React app on http://localhost:3000
```

Then click **Load Students** in the app.

## Folder structure

```
student-result-app/
├── db.json                       JSON Server database (stores students)
├── index.html                    Page shell (Vite keeps index.html in the project root)
├── public/                       Static files (favicon)
├── src/
│   ├── components/
│   │   ├── StudentList.jsx       All students + Load / Add / Edit / Delete / View buttons
│   │   ├── StudentForm.jsx       Add + Edit form (useState for form state)
│   │   └── StudentDetails.jsx    Read-only details of one student
│   ├── services/
│   │   └── studentService.js     All API calls (GET, POST, PUT, DELETE)
│   ├── App.jsx                   Main state + screen switching
│   ├── App.css                   Styles
│   └── index.js                  React entry point
├── package.json
└── vite.config.js
```

## CRUD flow

| Action  | How                                          | Request                |
|---------|----------------------------------------------|------------------------|
| Read    | Click **Load Students**                      | `GET /students`        |
| View    | Click **View** on a row                      | `GET /students/:id`    |
| Create  | **+ Add Student** → fill form → submit       | `POST /students`       |
| Update  | **Edit** → change values → **Save Changes**  | `PUT /students/:id`    |
| Delete  | **Delete** → confirm                         | `DELETE /students/:id` |

After adding, editing or deleting, an alert is shown and you click **Load Students** again to refresh the list.

## Extra features

- Search by name, section or grade
- Sorting (name, marks, section)
- Form validation with inline errors
- Grade auto-filled from marks (can be changed)
- Loading spinner and error messages (e.g. when JSON Server is not running)
- Summary cards (total, average marks, passed, failed)
- Pass/fail result and a marks progress bar on the details screen
- Responsive layout
