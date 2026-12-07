// Handles ALL communication with JSON Server using the Fetch API.
// Start the server with:  npm run server   (runs on http://localhost:5000)

const BASE_URL = "http://localhost:5000/students";


// fetch() only rejects on network errors (e.g. server not running).
// For HTTP errors like 404 or 500 we check response.ok ourselves.
async function handleResponse(response) {
    if (!response.ok) {
        throw new Error("Request failed with status " + response.status);
    }
    return response.json();
}

// fetch() throws a TypeError when the server cannot be reached.
// This converts it into a clear message for the user.
function networkError() {
    return new Error("Cannot reach JSON Server. Did you run \"npm run server\"?");
}


// READ: GET /students -> all students
export async function getAllStudents() {
    try {
        const response = await fetch(BASE_URL);
        return await handleResponse(response);
    } catch (error) {
        throw error.name === "TypeError" ? networkError() : error;
    }
}

// READ ONE: GET /students/:id -> a single student
export async function getStudentById(id) {
    try {
        const response = await fetch(BASE_URL + "/" + id);
        return await handleResponse(response);
    } catch (error) {
        throw error.name === "TypeError" ? networkError() : error;
    }
}

// CREATE: POST /students -> JSON Server adds a new id automatically
export async function addStudent(student) {
    try {
        const response = await fetch(BASE_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        });
        return await handleResponse(response);
    } catch (error) {
        throw error.name === "TypeError" ? networkError() : error;
    }
}

// UPDATE: PUT /students/:id -> replaces the whole student record
export async function updateStudent(id, student) {
    try {
        const response = await fetch(BASE_URL + "/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        });
        return await handleResponse(response);
    } catch (error) {
        throw error.name === "TypeError" ? networkError() : error;
    }
}

// DELETE: DELETE /students/:id
export async function deleteStudent(id) {
    try {
        const response = await fetch(BASE_URL + "/" + id, { method: "DELETE" });
        return await handleResponse(response);
    } catch (error) {
        throw error.name === "TypeError" ? networkError() : error;
    }
}
