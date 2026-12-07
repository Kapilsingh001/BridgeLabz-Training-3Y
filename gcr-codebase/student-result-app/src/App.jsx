import { useState } from "react";
import StudentList from "./components/StudentList.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentDetails from "./components/StudentDetails.jsx";
import * as studentService from "./services/studentService.js";
import "./App.css";

// App holds ALL main state and decides which screen to show.
// No useEffect is used: every API call happens inside a button click
// handler or a form submission.
function App() {

    // ---------------- State ----------------
    const [students, setStudents] = useState([]);              // list from JSON Server
    const [selectedStudent, setSelectedStudent] = useState(null); // student being edited/viewed
    const [mode, setMode] = useState("list");                  // "list" | "add" | "edit" | "details"

    const [isLoading, setIsLoading] = useState(false);         // true while "Load Students" runs
    const [hasLoaded, setHasLoaded] = useState(false);         // true after the first successful load
    const [isListStale, setIsListStale] = useState(false);     // true after add/edit/delete until reloaded
    const [errorMessage, setErrorMessage] = useState("");


    // ---------------- Read ----------------

    // "Load Students" button -> GET /students
    async function handleLoadStudents() {
        setIsLoading(true);
        setErrorMessage("");

        try {
            const data = await studentService.getAllStudents();
            setStudents(data);
            setHasLoaded(true);
            setIsListStale(false);
        } catch (error) {
            setErrorMessage(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    // "View" button -> GET /students/:id, then show the details screen
    async function handleViewStudent(studentId) {
        setErrorMessage("");

        try {
            const student = await studentService.getStudentById(studentId);
            setSelectedStudent(student);
            setMode("details");
        } catch (error) {
            setErrorMessage(error.message);
        }
    }


    // ---------------- Create / Update ----------------

    function handleAddClick() {
        setSelectedStudent(null);
        setMode("add");
    }

    function handleEditClick(student) {
        setSelectedStudent(student);
        setMode("edit");
    }

    // Form submit -> POST (add) or PUT (edit)
    // Returns normally on success; throws so the form can show the error
    async function handleFormSubmit(studentData) {
        if (mode === "edit") {
            await studentService.updateStudent(selectedStudent.id, studentData);
            alert("Student \"" + studentData.name + "\" updated successfully!\nClick \"Load Students\" to see the changes.");
        } else {
            await studentService.addStudent(studentData);
            alert("Student \"" + studentData.name + "\" added successfully!\nClick \"Load Students\" to see the new student.");
        }

        setIsListStale(true);
        setSelectedStudent(null);
        setMode("list");
    }


    // ---------------- Delete ----------------

    // "Delete" button -> confirm, then DELETE /students/:id
    async function handleDeleteStudent(student) {
        const isConfirmed = window.confirm("Delete \"" + student.name + "\"? This cannot be undone.");
        if (!isConfirmed) {
            return;
        }

        setErrorMessage("");

        try {
            await studentService.deleteStudent(student.id);
            alert("Student \"" + student.name + "\" deleted successfully!\nClick \"Load Students\" to refresh the list.");
            setIsListStale(true);
        } catch (error) {
            setErrorMessage(error.message);
        }
    }


    // Back / Cancel -> return to the list screen
    function handleBackToList() {
        setSelectedStudent(null);
        setMode("list");
    }


    // ---------------- View switching ----------------
    return (
        <div className="app">
            <header className="app-header">
                <h1>Student Result Management System</h1>
                <p>React &middot; useState &middot; JSON Server &middot; Fetch API</p>
            </header>

            <main className="app-main">
                {errorMessage && (
                    <div className="alert alert-error" role="alert">
                        {errorMessage}
                        <button className="alert-close" onClick={() => setErrorMessage("")} aria-label="Dismiss">&times;</button>
                    </div>
                )}

                {mode === "list" && (
                    <StudentList
                        students={students}
                        isLoading={isLoading}
                        hasLoaded={hasLoaded}
                        isListStale={isListStale}
                        onLoad={handleLoadStudents}
                        onAdd={handleAddClick}
                        onEdit={handleEditClick}
                        onDelete={handleDeleteStudent}
                        onView={handleViewStudent}
                    />
                )}

                {(mode === "add" || mode === "edit") && (
                    <StudentForm
                        // key forces a fresh form (fresh useState) for each student
                        key={selectedStudent ? selectedStudent.id : "new"}
                        mode={mode}
                        initialStudent={selectedStudent}
                        onSubmit={handleFormSubmit}
                        onCancel={handleBackToList}
                    />
                )}

                {mode === "details" && selectedStudent && (
                    <StudentDetails
                        student={selectedStudent}
                        onBack={handleBackToList}
                        onEdit={handleEditClick}
                    />
                )}
            </main>
        </div>
    );
}

export default App;
