import { useState } from "react";

const SECTIONS = ["A", "B", "C", "D", "E"];
const GRADES = ["A+", "A", "B", "C", "D", "F"];

// Suggests a grade from marks (the user can still change it)
export function calculateGrade(marks) {
    if (marks >= 90) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    if (marks >= 40) return "D";
    return "F";
}


// One form for BOTH adding and editing a student.
// Form data, errors and the saving flag are all kept with useState.
function StudentForm({ mode, initialStudent, onSubmit, onCancel }) {

    const isEditMode = mode === "edit";

    // Start with the student's current values when editing, or empty values when adding
    const [formData, setFormData] = useState({
        name: initialStudent ? initialStudent.name : "",
        section: initialStudent ? initialStudent.section : "",
        marks: initialStudent ? String(initialStudent.marks) : "",
        grade: initialStudent ? initialStudent.grade : ""
    });

    const [errors, setErrors] = useState({});
    const [isSaving, setIsSaving] = useState(false);
    const [submitError, setSubmitError] = useState("");


    // Returns an object of error messages (empty object = valid)
    function validate(data) {
        const newErrors = {};
        const marks = Number(data.marks);

        if (data.name.trim().length < 2) {
            newErrors.name = "Name must be at least 2 characters.";
        } else if (!/^[A-Za-z .]+$/.test(data.name.trim())) {
            newErrors.name = "Name can contain only letters, spaces and dots.";
        }

        if (!data.section) {
            newErrors.section = "Please select a section.";
        }

        if (data.marks === "") {
            newErrors.marks = "Marks are required.";
        } else if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
            newErrors.marks = "Marks must be between 0 and 100.";
        }

        if (!data.grade) {
            newErrors.grade = "Please select a grade.";
        }

        return newErrors;
    }


    // One change handler for every input (uses the input's "name" attribute)
    function handleChange(event) {
        const { name, value } = event.target;
        const updatedData = { ...formData, [name]: value };

        // Auto-fill the grade whenever valid marks are typed
        if (name === "marks" && value !== "" && Number(value) >= 0 && Number(value) <= 100) {
            updatedData.grade = calculateGrade(Number(value));
        }

        setFormData(updatedData);

        // Once a field has an error, re-check it while the user fixes it
        if (errors[name] || (name === "marks" && errors.grade)) {
            setErrors(validate(updatedData));
        }
    }


    async function handleSubmit(event) {
        event.preventDefault();   // Stop the page from reloading

        const validationErrors = validate(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        setIsSaving(true);
        setSubmitError("");

        try {
            await onSubmit({
                name: formData.name.trim(),
                section: formData.section,
                marks: Number(formData.marks),
                grade: formData.grade
            });
        } catch (error) {
            setSubmitError(error.message);
            setIsSaving(false);
        }
    }


    return (
        <section className="card form-card">
            <h2>{isEditMode ? "Edit Student" : "Add New Student"}</h2>

            {submitError && <div className="alert alert-error">{submitError}</div>}

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="e.g. Kapil"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? "invalid" : ""}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="section">Section</label>
                        <select
                            id="section"
                            name="section"
                            value={formData.section}
                            onChange={handleChange}
                            className={errors.section ? "invalid" : ""}
                        >
                            <option value="">Select section</option>
                            {SECTIONS.map((section) => (
                                <option key={section} value={section}>Section {section}</option>
                            ))}
                        </select>
                        {errors.section && <span className="field-error">{errors.section}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="marks">Marks (out of 100)</label>
                        <input
                            id="marks"
                            name="marks"
                            type="number"
                            min="0"
                            max="100"
                            placeholder="0 - 100"
                            value={formData.marks}
                            onChange={handleChange}
                            className={errors.marks ? "invalid" : ""}
                        />
                        {errors.marks && <span className="field-error">{errors.marks}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="grade">Grade</label>
                        <select
                            id="grade"
                            name="grade"
                            value={formData.grade}
                            onChange={handleChange}
                            className={errors.grade ? "invalid" : ""}
                        >
                            <option value="">Select grade</option>
                            {GRADES.map((grade) => (
                                <option key={grade} value={grade}>{grade}</option>
                            ))}
                        </select>
                        {errors.grade && <span className="field-error">{errors.grade}</span>}
                    </div>
                </div>

                <p className="hint">The grade is filled in automatically from the marks. You can still change it.</p>

                <div className="form-buttons">
                    <button type="submit" className="btn btn-primary" disabled={isSaving}>
                        {isSaving ? "Saving..." : isEditMode ? "Save Changes" : "Add Student"}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={isSaving}>
                        Cancel
                    </button>
                </div>
            </form>
        </section>
    );
}

export default StudentForm;
