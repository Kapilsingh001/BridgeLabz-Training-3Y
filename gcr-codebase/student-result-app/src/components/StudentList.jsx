import { useState } from "react";

// Shows all students in a table with Load / Add / Edit / Delete / View buttons.
// Extra features: search, sorting and a small summary (all with useState only).
function StudentList({ students, isLoading, hasLoaded, isListStale, onLoad, onAdd, onEdit, onDelete, onView }) {

    const [searchText, setSearchText] = useState("");
    const [sortBy, setSortBy] = useState("id");


    // Search: match name, section or grade (case-insensitive)
    const search = searchText.trim().toLowerCase();
    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search) ||
        student.section.toLowerCase().includes(search) ||
        student.grade.toLowerCase().includes(search)
    );

    // Sort a COPY so the original state array is never changed
    const sortedStudents = [...filteredStudents].sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "marks-high") return b.marks - a.marks;
        if (sortBy === "marks-low") return a.marks - b.marks;
        if (sortBy === "section") return a.section.localeCompare(b.section) || a.name.localeCompare(b.name);
        return Number(a.id) - Number(b.id);
    });

    // Summary numbers for the loaded list
    const totalStudents = students.length;
    const averageMarks = totalStudents
        ? (students.reduce((sum, student) => sum + Number(student.marks), 0) / totalStudents).toFixed(1)
        : 0;
    const passedCount = students.filter((student) => student.grade !== "F").length;


    return (
        <section className="card">
            <div className="toolbar">
                <h2>Students</h2>
                <div className="toolbar-buttons">
                    <button className="btn btn-secondary" onClick={onLoad} disabled={isLoading}>
                        {isLoading ? "Loading..." : "Load Students"}
                    </button>
                    <button className="btn btn-primary" onClick={onAdd}>+ Add Student</button>
                </div>
            </div>

            {isListStale && (
                <div className="alert alert-info">
                    Data has changed. Click <b>Load Students</b> to see the latest list.
                </div>
            )}

            {isLoading && <div className="spinner" aria-label="Loading"></div>}

            {!isLoading && !hasLoaded && (
                <p className="empty-state">Click <b>Load Students</b> to fetch students from JSON Server.</p>
            )}

            {!isLoading && hasLoaded && (
                <>
                    <div className="stats">
                        <div className="stat"><span>{totalStudents}</span>Students</div>
                        <div className="stat"><span>{averageMarks}</span>Average Marks</div>
                        <div className="stat"><span>{passedCount}</span>Passed</div>
                        <div className="stat"><span>{totalStudents - passedCount}</span>Failed</div>
                    </div>

                    <div className="filters">
                        <input
                            type="search"
                            placeholder="Search by name, section or grade..."
                            value={searchText}
                            onChange={(event) => setSearchText(event.target.value)}
                        />
                        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                            <option value="id">Sort: Default</option>
                            <option value="name">Sort: Name (A-Z)</option>
                            <option value="marks-high">Sort: Marks (High-Low)</option>
                            <option value="marks-low">Sort: Marks (Low-High)</option>
                            <option value="section">Sort: Section</option>
                        </select>
                    </div>

                    {sortedStudents.length === 0 ? (
                        <p className="empty-state">
                            {totalStudents === 0 ? "No students found. Add one!" : "No students match your search."}
                        </p>
                    ) : (
                        <div className="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Name</th>
                                        <th>Section</th>
                                        <th>Marks</th>
                                        <th>Grade</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sortedStudents.map((student, index) => (
                                        <tr key={student.id}>
                                            <td>{index + 1}</td>
                                            <td>{student.name}</td>
                                            <td>{student.section}</td>
                                            <td>{student.marks}</td>
                                            <td>
                                                <span className={"grade grade-" + student.grade.replace("+", "plus")}>
                                                    {student.grade}
                                                </span>
                                            </td>
                                            <td className="actions">
                                                <button className="btn btn-small btn-view" onClick={() => onView(student.id)}>View</button>
                                                <button className="btn btn-small btn-edit" onClick={() => onEdit(student)}>Edit</button>
                                                <button className="btn btn-small btn-delete" onClick={() => onDelete(student)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}

export default StudentList;
