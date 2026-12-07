// Read-only view of ONE student's complete result.
function StudentDetails({ student, onBack, onEdit }) {

    const marks = Number(student.marks);
    const hasPassed = student.grade !== "F";

    return (
        <section className="card details-card">
            <h2>Student Result Details</h2>

            <div className="details-header">
                <div className="avatar" aria-hidden="true">
                    {student.name.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h3>{student.name}</h3>
                    <p className="muted">Student ID: {student.id}</p>
                </div>
            </div>

            <dl className="details-grid">
                <div>
                    <dt>Name</dt>
                    <dd>{student.name}</dd>
                </div>
                <div>
                    <dt>Section</dt>
                    <dd>{student.section}</dd>
                </div>
                <div>
                    <dt>Marks</dt>
                    <dd>{marks} / 100</dd>
                </div>
                <div>
                    <dt>Grade</dt>
                    <dd>
                        <span className={"grade grade-" + student.grade.replace("+", "plus")}>{student.grade}</span>
                    </dd>
                </div>
                <div>
                    <dt>Result</dt>
                    <dd className={hasPassed ? "result-pass" : "result-fail"}>
                        {hasPassed ? "PASS" : "FAIL"}
                    </dd>
                </div>
            </dl>

            {/* Simple progress bar showing the percentage */}
            <div className="progress" aria-label={"Marks " + marks + " percent"}>
                <div
                    className={"progress-fill " + (hasPassed ? "pass" : "fail")}
                    style={{ width: Math.min(Math.max(marks, 0), 100) + "%" }}
                ></div>
            </div>
            <p className="muted">{marks}% scored</p>

            <div className="form-buttons">
                <button className="btn btn-secondary" onClick={onBack}>&larr; Back to List</button>
                <button className="btn btn-primary" onClick={() => onEdit(student)}>Edit Student</button>
            </div>
        </section>
    );
}

export default StudentDetails;
